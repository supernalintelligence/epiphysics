"""Apply one reported theorem to an explicitly supported finite tensor encoding.

This is a premise checker and formula instantiator, not a theorem prover. The
existence of the price family is a source-attributed premise, never inferred from
a few examples. Only Theorem 1.1's shared-label clause is executable here.
"""
from __future__ import annotations

import argparse
from copy import deepcopy
from itertools import combinations
import json
import math
import sys

from .store import canonical, digest
from .tensor_triangles import DEFAULT_RECORD, DEFAULT_SITES, build_graph, decode, evaluate

THEOREM_ID = "egt:theorem_1_1"
CLAUSE_ID = "shared_label_price"
BUNDLE_SHA256 = "c51490406e75bda7f56571a4fc9711392f50d5fdde937664c56d3b9a2d07649c"
ARITIES = {"all_of": None, "eq": 2, "multiply": 2, "log2": 1,
           "price": 3, "diagonal_tensor": 3, "site_placement": 1, "mean_width": 1,
           "tensor_semiring": 2, "indices": 1, "spectral_evaluation": 2,
           "group_and_pad": 3, "implies": 2, "equal_labeled_distances": 2, "scale_placement": 2}
TYPE_ARITIES = {"field": 0, "real_hilbert_space": 0, "compatible_tensor_price_assignment": 2,
                "finite_nonempty_subset": 1, "positive_integer": 0,
                "finite_positive_diameter_subset": 1, "spectral_point": 1,
                "finite_tensor": 1, "placement": 2, "nonzero_finite_tensor": 1, "nonnegative_real": 0}


def check_scope(term, scope=frozenset()):
    """Check symbolic arities and bound references; this does not check a proof."""
    if not isinstance(term, dict):
        raise ValueError("Symbolic terms must be objects")
    if set(term) == {"ref"}:
        if term["ref"] not in scope:
            raise ValueError(f"Unbound variable: {term['ref']}")
        return
    op = term.get("op")
    if op in ("forall", "exists"):
        if set(term) - {"op", "binders", "body", "clause_id"} or not term.get("binders"):
            raise ValueError("Invalid quantifier structure")
        nested = set(scope)
        for binder in term["binders"]:
            if set(binder) != {"id", "type"} or not isinstance(binder["id"], str) or not binder["id"] or binder["id"] in nested:
                raise ValueError("Invalid or shadowed binder")
            kind = binder["type"]
            if set(kind) != {"constructor", "arguments"} or kind["constructor"] not in TYPE_ARITIES:
                raise ValueError("Unknown binder type")
            if len(kind["arguments"]) != TYPE_ARITIES[kind["constructor"]]:
                raise ValueError("Wrong type-constructor arity")
            for argument in kind["arguments"]:
                check_scope(argument, nested)
            nested.add(binder["id"])
        check_scope(term["body"], nested)
        return
    if op not in ARITIES or set(term) - {"op", "args", "clause_id"} or not isinstance(term.get("args"), list):
        raise ValueError("Unknown symbolic operator")
    if (ARITIES[op] is None and len(term["args"]) < 2) or (ARITIES[op] is not None and len(term["args"]) != ARITIES[op]):
        raise ValueError("Wrong symbolic operator arity")
    for argument in term["args"]:
        check_scope(argument, scope)


def checked_theorem(record):
    matches = [c for c in record["claims"] if c["id"] == THEOREM_ID]
    if len(matches) != 1:
        raise ValueError("Expected exactly one selected theorem")
    claim = matches[0]
    rep = claim["representation"]
    check_scope(rep["statement"])
    nodes = {n["id"]: n for n in record["nodes"]}
    if len(nodes) != len(record["nodes"]):
        raise ValueError("Duplicate native entity identifiers")
    bundle = {"claim": claim, "source": {k: record["source"][k] for k in ("id", "title", "sha256", "url")},
              "native_entities": [nodes[eid] for eid in rep["native_entities"]]}
    if digest(canonical(bundle).encode()) != BUNDLE_SHA256:
        raise ValueError("The theorem, source or native entities differ from the reviewed application rule")
    return rep


def theorem_context(record):
    checked_theorem(record)
    return {"kind": "chosen_existential_witness", "theorem_id": THEOREM_ID,
            "coefficient_field": "Q", "space": "R^2", "metric": "euclidean",
            "trust": "reported_theorem_assumed"}


def apply_shared_label_price(graph, record, context):
    report = {"theorem_id": THEOREM_ID, "clause_id": CLAUSE_ID, "decision": "rejected",
              "checks": [], "bindings": {}, "conclusion": None,
              "assurance": "Application conditional on the reported theorem; no theorem proof was checked."}

    def check(name, passed, detail):
        report["checks"].append({"predicate": name, "passed": bool(passed), "detail": detail})
        if not passed:
            report["reason"] = name
        return passed

    try:
        rep = checked_theorem(record)
        report["theorem_bundle_sha256"] = BUNDLE_SHA256
        report["graph_sha256"] = digest(canonical(graph).encode())
        report["source"] = deepcopy(rep["source"])
        check("reviewed_theorem_record", True, "Scoped statement, definitions and source binding match the reviewed rule.")
        if not check("selected_price_is_the_theorem_witness", context == theorem_context(record),
                     "H must be the witness supplied by Theorem 1.1 for Q and Euclidean R^2, not an arbitrary cost function."):
            return report
        nodes, order, by_site, ports, port_labels, label_sites = decode(graph)
        values = evaluate(graph)
        field = next(n["id"] for n in nodes.values() if n["kind"] == "field")
        tensor = next(n["id"] for n in nodes.values() if n["kind"] == "tensor")
        positions = [nodes[s]["coordinates"] for s in order]
        if not check("supported_field_and_geometry", len({tuple(p) for p in positions}) == 3,
                     "The current checker handles Q, three distinct sites in Euclidean R^2 and at most six binary ports. These are checker limits, not limits of the theorem."):
            return report
        report["bindings"] = {"k": {"entity": field, "value": "Q"}, "K": {"value": "R^2", "metric": "euclidean"},
                              "H": deepcopy(context), "S1": {"entities": order, "coordinates": positions},
                              "matched_tensor": tensor}
        dimensions = list(values["local_dimensions"].values())
        if not check("equal_grouped_dimensions", len(set(dimensions)) == 1,
                     {"local_dimensions": values["local_dimensions"], "required": "Every site has the same basis dimension q."}):
            return report
        q = dimensions[0]
        report["bindings"]["q1"] = {"type": "positive_integer", "value": q, "derived_from": "grouped port dimensions"}
        grouped = {}
        for assignment in values["nonzero_assignments"]:
            bits = dict(zip(ports, assignment))
            local = tuple(sum(bits[p["id"]] << (len(by_site[s])-j-1) for j, p in enumerate(by_site[s])) for s in order)
            grouped[local] = bits
        diagonal = {(j, j, j) for j in range(q)}
        actual = set(grouped)
        matches = actual == diagonal
        check("coefficients_match_diagonal_in_supplied_basis", matches,
              {"expected_nonzero_coefficients": q, "actual_nonzero_coefficients": len(actual),
               "coefficient_domain": "Q", "nonzero_values": 1,
               "method": "Enumerated the complete binary-port tensor, grouped each site's ordered indices, and compared exact support to Delta_S(q)."})
        if not matches:
            extra = sorted(actual - diagonal)
            witness = extra[0] if extra else sorted(diagonal - actual)[0]
            report["counterexample"] = {"site_basis_indices": dict(zip(values["site_order"], witness)),
                                        "tensor_coefficient": int(witness in actual), "required_diagonal_coefficient": int(witness in diagonal)}
            if extra:
                report["counterexample"]["port_assignment"] = grouped[witness]
            return report
        width = sum(math.dist(a, b) for a, b in combinations(positions, 2)) / 2
        report.update(decision="accepted", conclusion={
            "status": "derived_under_reported_theorem", "subject_entity": tensor,
            "quantity": "H(T;x) for the selected theorem witness",
            "symbolic": "W(S1) * log2(q1)", "mean_width": width, "q": q,
            "numeric_value": width * math.log2(q), "numeric_method": "IEEE-754 evaluation of the planar mean-width formula; coefficients checked exactly",
        })
        report["derivation"] = ["Instantiate universal k,K by Q and Euclidean R^2.",
                                "Choose the single existential H supplied by the reported theorem.",
                                "Match the represented tensor to Delta_S(q) using its full coefficients in the supplied basis.",
                                "Instantiate shared_label_price at these sites and derived q.",
                                "Evaluate W(S) log2(q), with planar W equal to half the hull perimeter."]
        return report
    except (ValueError, TypeError, KeyError, OverflowError) as error:
        check("supported_input", False, str(error))
        return report


def run_demo(record):
    context = theorem_context(record)
    reports = []
    for example in record["examples"]:
        graph = build_graph(example, DEFAULT_SITES)
        result = apply_shared_label_price(graph, record, context)
        # Persist and reload the statement and graph, then run the checker again.
        replay = apply_shared_label_price(json.loads(canonical(graph)), json.loads(canonical(record)), json.loads(canonical(context)))
        if result != replay:
            raise ValueError("Application changed across serialization")
        reports.append({"example_id": example["id"], "application": result,
                        "exact_serialization_replay": True,
                        "separate_tensor_product_evaluation": evaluate(graph)["cost"]})
    return {"theorem_id": THEOREM_ID, "rule_scope": checked_theorem(record)["application_rule"], "applications": reports}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--json", action="store_true", help="Print complete bindings, premise checks, counterexamples and source identity")
    parser.add_argument("--public", action="store_true", help="Verify a record and saved report supplied on stdin, then emit the public view")
    args = parser.parse_args()
    if args.public:
        payload = json.load(sys.stdin)
        print(json.dumps(public_theorem(payload["record"], payload["report"]), ensure_ascii=False, allow_nan=False))
        return
    report = run_demo(json.loads(DEFAULT_RECORD.read_text()))
    if args.json:
        print(json.dumps(report, indent=2, ensure_ascii=False, allow_nan=False))
        return
    print("Theorem 1.1, shared-label clause. Conditional on the reported theorem.")
    for row in report["applications"]:
        app = row["application"]
        print(f"\n{row['example_id']}: {app['decision'].upper()}")
        if app["conclusion"]:
            c = app["conclusion"]
            print(f"  Matched Delta_S({c['q']}): H = {c['mean_width']:g} * log2({c['q']}) = {c['numeric_value']:g}")
        else:
            print("  Failed:", app["reason"])
            print("  Counterexample:", json.dumps(app.get("counterexample")))
            print(f"  Separate product-of-wires calculation: {row['separate_tensor_product_evaluation']:g}")
        print("  Statement, entities and application survive JSON round trip:", row["exact_serialization_replay"])


def public_theorem(record, saved_report):
    """Explicit public projection, recomputed without a network or model call."""
    report = run_demo(record)
    if saved_report != report:
        raise ValueError("Saved theorem applications differ from recomputed results")
    rep = checked_theorem(record)
    nodes = {n["id"]: n for n in record["nodes"]}
    applications = []
    for example, row in zip(record["examples"], report["applications"]):
        graph = build_graph(example, DEFAULT_SITES)
        _, order, by_site, _, port_labels, _ = decode(graph)
        app = row["application"]
        applications.append({
            "id": row["example_id"], "decision": app["decision"],
            "title": "Shared binary label" if app["decision"] == "accepted" else "Independent edge wires",
            "checks": app["checks"], "bindings": app["bindings"],
            "conclusion": app["conclusion"], "counterexample": app.get("counterexample"),
            "separateProductPrice": row["separate_tensor_product_evaluation"],
            "dimensions": evaluate(graph)["local_dimensions"],
            "ports": [{"id": p["id"], "site": s, "label": port_labels[p["id"]], "slot": p["slot"]}
                      for s in order for p in by_site[s]],
        })
    return {
        "theoremId": THEOREM_ID, "title": "Theorem 1.1: Euclidean prices",
        "source": {"href": record["source"]["url"], "page": 2, "pdfSha256": rep["source"]["pdf_sha256"]},
        "quantifiers": "For every coefficient field k and real Hilbert space K, there exists one compatible price assignment H satisfying all three clauses.",
        "clauses": ["Shared labels: H(Δ_S(q)) = W(S) log₂(q) for every finite nonempty S and integer q ≥ 1.",
                    "Spectral realization: on each finite positive-diameter site set, H is mean width times the logarithm of a spectral point, with grouping, padding and compatibility.",
                    "Placement invariance: for nonzero tensors, H depends only on labeled distances and scales linearly under nonnegative scaling."],
        "statement": rep["statement"],
        "entities": [{"id": eid, "name": nodes[eid]["name"], "definition": nodes[eid]["definition"]}
                     for eid in rep["native_entities"]],
        "scope": "This checker handles Q, three distinct sites in Euclidean R², and at most six binary ports. It checks exact coefficients in the supplied grouped basis. Only the shared-label clause is executed.",
        "assurance": "The reported theorem is assumed. Its proof was not checked locally. Example coordinates are constructed; spectral price is not money or utility.",
        "applications": applications,
    }


if __name__ == "__main__":
    main()
