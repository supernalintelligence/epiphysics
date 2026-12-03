from copy import deepcopy
import json
import unittest

from epiphysics.store import canonical
from epiphysics.tensor_triangles import DEFAULT_RECORD, DEFAULT_SITES, build_graph
from epiphysics.tensor_theorem import (
    apply_shared_label_price, checked_theorem, check_scope, run_demo, theorem_context, public_theorem,
)
from epiphysics.transforms import _compute_graph


class TensorTheoremTests(unittest.TestCase):
    def setUp(self):
        self.record = json.loads(DEFAULT_RECORD.read_text())
        self.context = theorem_context(self.record)
        self.shared, self.wires = [build_graph(e, DEFAULT_SITES) for e in self.record["examples"]]

    def apply(self, graph, *, record=None, context=None):
        return apply_shared_label_price(graph, self.record if record is None else record,
                                        self.context if context is None else context)

    def test_source_scope_and_all_three_conclusions_are_preserved(self):
        rep = checked_theorem(self.record)
        outer = rep["statement"]
        self.assertEqual([b["id"] for b in outer["binders"]], ["k", "K"])
        self.assertEqual(outer["op"], "forall")
        self.assertEqual(outer["body"]["op"], "exists")
        self.assertEqual([b["id"] for b in outer["body"]["binders"]], ["H"])
        self.assertEqual([c["clause_id"] for c in outer["body"]["body"]["args"]],
                         ["shared_label_price", "spectral_realization", "placement_invariance"])
        self.assertEqual(rep["proof_status"]["local_proof_check"], "not_run")
        self.assertEqual(rep["source"]["pdf_pages"], [2])

    def test_valid_application_derives_cost_and_records_assumed_price_witness(self):
        app = self.apply(self.shared)
        self.assertEqual(app["decision"], "accepted")
        self.assertEqual(app["conclusion"]["numeric_value"], 6)
        self.assertEqual(app["bindings"]["q1"]["value"], 2)
        self.assertEqual(app["bindings"]["H"]["trust"], "reported_theorem_assumed")
        self.assertEqual(app["conclusion"]["status"], "derived_under_reported_theorem")
        self.assertTrue(all(c["passed"] for c in app["checks"]))

    def test_rejected_application_has_a_real_off_diagonal_coefficient(self):
        app = self.apply(self.wires)
        self.assertEqual(app["decision"], "rejected")
        self.assertIsNone(app["conclusion"])
        self.assertEqual(app["reason"], "coefficients_match_diagonal_in_supplied_basis")
        c = app["counterexample"]
        # Independent check of the actual port equalities and grouped basis.
        p = c["port_assignment"]
        self.assertEqual(p["port:A.ab"], p["port:B.ab"])
        self.assertEqual(p["port:B.bc"], p["port:C.bc"])
        self.assertEqual(p["port:C.ca"], p["port:A.ca"])
        indices = {"A": 2*p["port:A.ab"]+p["port:A.ca"],
                   "B": 2*p["port:B.ab"]+p["port:B.bc"],
                   "C": 2*p["port:C.bc"]+p["port:C.ca"]}
        self.assertEqual(c["site_basis_indices"], indices)
        self.assertGreater(len(set(indices.values())), 1)
        self.assertEqual((c["tensor_coefficient"], c["required_diagonal_coefficient"]), (1, 0))

    def test_equivalent_factorization_is_recognized_as_a_four_valued_diagonal(self):
        # Two common binary labels become one q=4 label after grouping local indices.
        e = deepcopy(self.record["examples"][0])
        e["label_instances"].append({"id": "j", "dimension": 2, "ports": ["A.j", "B.j", "C.j"]})
        e["local_dimensions"] = {s: 4 for s in e["sites"]}
        app = self.apply(build_graph(e, DEFAULT_SITES))
        self.assertEqual(app["decision"], "accepted")
        self.assertEqual(app["conclusion"]["q"], 4)
        self.assertEqual(app["conclusion"]["numeric_value"], 12)

    def test_application_uses_geometry_and_structure_not_example_names_or_asserted_answers(self):
        e = deepcopy(self.record["examples"][0])
        e["id"], e["price"] = "arbitrary", "999"
        graph = build_graph(e, {s: [2*x, 2*y] for s, (x, y) in DEFAULT_SITES.items()})
        self.assertEqual(self.apply(graph)["conclusion"]["numeric_value"], 12)
        wires = deepcopy(self.wires)
        wires["is_diagonal"], wires["expected_cost"] = True, 6
        self.assertEqual(self.apply(wires)["decision"], "rejected")

    def test_different_cost_semantics_and_checker_limit_are_not_silently_admitted(self):
        for change in ({"kind": "money"}, {"metric": "cosine"}, {"trust": "locally_proved"}):
            with self.subTest(change=change):
                self.assertEqual(self.apply(self.shared, context={**self.context, **change})["reason"],
                                 "selected_price_is_the_theorem_witness")
        graph = deepcopy(self.shared)
        next(n for n in graph["entities"] if n["id"] == "site:B")["coordinates"] = [0, 0]
        self.assertEqual(self.apply(graph)["reason"], "supported_field_and_geometry")

    def test_altered_assumptions_conclusions_sources_or_entity_definitions_are_rejected(self):
        changes = [lambda r: r["claims"][0]["representation"]["statement"]["body"].update(op="forall"),
                   lambda r: r["claims"][0]["representation"]["statement"]["body"]["body"]["args"].pop(),
                   lambda r: r["claims"][0]["representation"]["proof_status"].update(local_proof_check="passed"),
                   lambda r: r["source"].update(sha256="0"*64),
                   lambda r: next(n for n in r["nodes"] if n["id"] == "egt:price").update(definition="Money")]
        for change in changes:
            record = deepcopy(self.record)
            change(record)
            with self.subTest(change=change):
                self.assertEqual(self.apply(self.shared, record=record)["decision"], "rejected")
        with self.assertRaisesRegex(ValueError, "Unbound variable"):
            check_scope({"op": "eq", "args": [{"ref": "x"}, {"ref": "x"}]})

    def test_lost_entities_rejected_and_identity_and_serialization_preserve_application(self):
        identity = _compute_graph(self.shared, "identity", {})["output_model"]
        self.assertEqual(self.apply(identity), self.apply(self.shared))
        self.assertEqual(self.apply(json.loads(canonical(identity))), self.apply(self.shared))
        projected = _compute_graph(self.shared, "project_entities", {"entity_ids": ["site:A", "site:B", "site:C"]})["output_model"]
        self.assertEqual(self.apply(projected)["decision"], "rejected")
        report = run_demo(self.record)
        self.assertEqual([r["application"]["decision"] for r in report["applications"]], ["accepted", "rejected"])
        self.assertTrue(all(r["exact_serialization_replay"] for r in report["applications"]))

    def test_public_view_preserves_entities_and_rejects_a_stale_saved_application(self):
        report = run_demo(self.record)
        view = public_theorem(self.record, report)
        self.assertEqual([a["decision"] for a in view["applications"]], ["accepted", "rejected"])
        self.assertEqual(view["statement"], checked_theorem(self.record)["statement"])
        self.assertEqual([e["id"] for e in view["entities"]], checked_theorem(self.record)["native_entities"])
        self.assertNotIn('.supernal-local', json.dumps(view))
        self.assertNotIn('local_capture', json.dumps(view))
        self.assertEqual(len(view["applications"][1]["ports"]), 6)
        report["applications"][1]["application"]["decision"] = "accepted"
        with self.assertRaisesRegex(ValueError, "differ from recomputed"):
            public_theorem(self.record, report)


if __name__ == "__main__":
    unittest.main()
