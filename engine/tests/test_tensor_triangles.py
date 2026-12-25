from copy import deepcopy
from itertools import combinations, product
import json
import math
import unittest

from epiphysics.tensor_triangles import (
    DEFAULT_RECORD, DEFAULT_SITES, build_graph, decode, evaluate, run_demo,
)


class TensorTrianglesTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.record = json.loads(DEFAULT_RECORD.read_text())

    def graphs(self, sites=None):
        return [build_graph(e, sites or DEFAULT_SITES) for e in self.record["examples"]]

    def test_all_coefficients_match_independent_definitions(self):
        shared, wires = map(evaluate, self.graphs())
        self.assertEqual(shared["port_order"], ["port:A.i", "port:B.i", "port:C.i"])
        self.assertEqual(wires["port_order"], ["port:A.ab", "port:A.ca", "port:B.ab", "port:B.bc", "port:C.bc", "port:C.ca"])
        # Independent full arrays, including all zero entries; not just term counts.
        for assignment in product((0, 1), repeat=3):
            a, b, c = assignment
            self.assertEqual(list(assignment) in shared["nonzero_assignments"], a == b == c)
        for assignment in product((0, 1), repeat=6):
            a, b, c, d, e, f = assignment
            self.assertEqual(list(assignment) in wires["nonzero_assignments"], a == c and b == f and d == e)
        self.assertEqual(shared["local_dimensions"], {"A": 2, "B": 2, "C": 2})
        self.assertEqual(wires["local_dimensions"], {"A": 4, "B": 4, "C": 4})
        self.assertEqual([len(x["nonzero_assignments"]) for x in (shared, wires)], [2, 8])

    def test_round_trip_preserves_every_entity_relation_and_cost(self):
        report = run_demo(self.record)
        originals = self.graphs()
        for original, result, expected in zip(originals, report["results"], [6, 12]):
            self.assertEqual(result["graph"], original)
            self.assertTrue(result["exact_round_trip"])
            self.assertTrue(result["sites_only_rejected"])
            self.assertEqual(result["evaluation"]["cost"], expected)

    def test_expected_answers_and_example_names_are_not_evaluation_inputs(self):
        examples = deepcopy(self.record["examples"])
        for example, expected in zip(examples, [6, 12]):
            example["price"] = "999999, deliberately false"
            example["coefficient_rule"] = "deliberately false"
            example["tensor"] = "deliberately false"
            example["id"] = "arbitrary name"
            self.assertEqual(evaluate(build_graph(example, DEFAULT_SITES))["cost"], expected)

    def test_translation_rotation_scaling_and_new_geometry(self):
        variants = [({s: [-y + 7, x - 9] for s, (x, y) in DEFAULT_SITES.items()}, [6, 12]),
                    ({s: [3*x, 3*y] for s, (x, y) in DEFAULT_SITES.items()}, [18, 36]),
                    ({"A": [0, 0], "B": [1, 0], "C": [0.5, math.sqrt(3)/2]}, [1.5, 3])]
        for sites, expected in variants:
            for graph, cost in zip(self.graphs(sites), expected):
                self.assertAlmostEqual(evaluate(graph)["cost"], cost)

    def test_mean_width_against_directional_projection_integral(self):
        # Independent geometric calculation of normalized planar mean width.
        # It checks our finite formula, not existence of a global spectral price.
        count = 10000
        total = 0
        for i in range(count):
            theta = math.pi * (i + 0.5) / count
            dots = [x*math.cos(theta) + y*math.sin(theta) for x, y in DEFAULT_SITES.values()]
            total += max(dots) - min(dots)
        width = math.pi / 2 * total / count
        self.assertAlmostEqual(evaluate(self.graphs()[0])["cost"], width, places=5)

    def test_entity_order_and_identifier_renaming_do_not_change_tensor(self):
        for graph in self.graphs():
            before = evaluate(graph)
            renaming = {n["id"]: f"node:{i}" for i, n in enumerate(graph["entities"])}
            for node in graph["entities"]:
                node["id"] = renaming[node["id"]]
                if node["kind"] == "tensor":
                    node["site_order"] = [renaming[s] for s in node["site_order"]]
            for edge in graph["relations"]:
                edge["source"], edge["target"] = renaming[edge["source"]], renaming[edge["target"]]
            graph["entities"].reverse()
            graph["relations"].reverse()
            after = evaluate(graph)
            for key in ("cost", "nonzero_assignments", "local_dimensions"):
                self.assertEqual(after[key], before[key])

    def test_pairwise_site_projection_loses_the_distinction(self):
        projections = []
        for graph in self.graphs():
            nodes, _, _, _, _, label_sites = decode(graph)
            projections.append({tuple(sorted((nodes[a]["name"], nodes[b]["name"])))
                                for sites in label_sites.values() for a, b in combinations(sites, 2)})
        self.assertEqual(projections, [{("A", "B"), ("A", "C"), ("B", "C")}] * 2)
        self.assertNotEqual(*[evaluate(g)["cost"] for g in self.graphs()])

    def test_corrupted_relationships_and_unsupported_operations_are_rejected(self):
        graph = self.graphs()[0]
        broken = deepcopy(graph)
        broken["relations"] = [e for e in broken["relations"] if not (e["source"] == "port:A.i" and e["type"] == "carries")]
        with self.assertRaisesRegex(ValueError, "exactly one site and one label"):
            evaluate(broken)
        broken = deepcopy(graph)
        next(n for n in broken["entities"] if n["kind"] == "tensor")["operation"] = "ordinary_sum"
        with self.assertRaisesRegex(ValueError, "Unsupported tensor operation"):
            evaluate(broken)
        broken = deepcopy(graph)
        next(n for n in broken["entities"] if n["kind"] == "label")["dimension"] = 3
        with self.assertRaisesRegex(ValueError, "binary labels only"):
            evaluate(broken)
        example = deepcopy(self.record["examples"][0])
        example["local_dimensions"]["A"] = 4
        with self.assertRaisesRegex(ValueError, "dimensions disagree"):
            build_graph(example, DEFAULT_SITES)


if __name__ == "__main__":
    unittest.main()
