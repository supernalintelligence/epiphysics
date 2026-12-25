"""Finite Figure 1 calculation, using the existing Epiphysics graph primitives.

Only tensor products of binary shared-label diagonals over Q at three planar
sites are supported. Costs apply the paper's reported theorem, not a proof or
an optimizer for arbitrary tensors. No ledger, scheduler, network or AI calls.
"""
from __future__ import annotations

import argparse
from copy import deepcopy
from itertools import combinations, product
import json
import math
from pathlib import Path

from .store import canonical
from .transforms import _compute_graph, _graph

PAPER = "egt:paper"
MODEL = "binary-shared-label-product-over-Q"
DEFAULT_RECORD = Path(__file__).resolve().parents[2] / "research/meta-representation/papers/euclidean-tensor-geometry/entities.json"
DEFAULT_SITES = {"A": [0, 0], "B": [3, 0], "C": [0, 4]}


def build_graph(example, sites):
    """Translate label instances and their ports; never read the expected price."""
    nodes, edges = [], []

    def node(eid, kind, **data):
        nodes.append(dict(id=eid, kind=kind, basis="reported", evidence_ids=[PAPER], **data))

    def edge(source, target, kind):
        edges.append(dict(source=source, target=target, type=kind,
                          basis="reported", evidence_ids=[PAPER]))

    node("field:Q", "field", name="Q")
    node("tensor", "tensor", operation=MODEL, site_order=["site:" + s for s in example["sites"]])
    edge("tensor", "field:Q", "over")
    slots = {s: 0 for s in example["sites"]}
    for s in slots:
        node("site:" + s, "site", name=s, coordinates=sites[s],
             coordinate_origin="chosen numerical instantiation, not measured data")
    for label in example["label_instances"]:
        lid = "label:" + label["id"]
        node(lid, "label", dimension=label["dimension"])
        for name in label["ports"]:
            site = name.split(".", 1)[0]
            node("port:" + name, "port", slot=slots[site])
            slots[site] += 1
            edge("tensor", "port:" + name, "has_port")
            edge("port:" + name, "site:" + site, "placed_at")
            edge("port:" + name, lid, "carries")
    model = {"schema_id": "epiphysics.graph.v1", "example_id": example["id"],
             "source": deepcopy(example["source"]), "entities": nodes, "relations": edges}
    actual = evaluate(model)["local_dimensions"]
    if actual != example["local_dimensions"]:
        raise ValueError("Catalog dimensions disagree with represented ports")
    return model


def decode(model):
    """Check semantic constraints in addition to the existing graph validation."""
    _graph(model, {PAPER})  # Local catalog reference, not a captured ledger observation.
    if model.get("schema_id") != "epiphysics.graph.v1":
        raise ValueError("Expected epiphysics.graph.v1")
    nodes = {n["id"]: n for n in model["entities"]}
    groups = {kind: [n for n in nodes.values() if n.get("kind") == kind]
              for kind in ("field", "tensor", "site", "label", "port")}
    if sum(map(len, groups.values())) != len(nodes):
        raise ValueError("Unsupported entity kind")
    if (len(groups["field"]) != 1 or groups["field"][0].get("name") != "Q"
            or len(groups["tensor"]) != 1 or len(groups["site"]) != 3
            or not 1 <= len(groups["label"]) <= 3 or not 3 <= len(groups["port"]) <= 6):
        raise ValueError("Expected one rational tensor with three sites, 1..3 labels and 3..6 ports")
    tensor = groups["tensor"][0]
    order = tensor.get("site_order", [])
    if (tensor.get("operation") != MODEL or len(order) != 3
            or set(order) != {n["id"] for n in groups["site"]}):
        raise ValueError("Unsupported tensor operation or site order")
    names = [nodes[s].get("name") for s in order]
    if any(not isinstance(s, str) or not s for s in names) or len(set(names)) != 3:
        raise ValueError("Sites require distinct names")
    for site in groups["site"]:
        xy = site.get("coordinates")
        if (not isinstance(xy, list) or len(xy) != 2
                or any(type(x) not in (int, float) or not math.isfinite(x) or abs(x) > 1e9 for x in xy)):
            raise ValueError("Expected finite bounded planar coordinates")
    for label in groups["label"]:
        if type(label.get("dimension")) is not int or label["dimension"] != 2:
            raise ValueError("This bounded evaluator supports binary labels only")
    allowed = {"over": ("tensor", "field"), "has_port": ("tensor", "port"),
               "placed_at": ("port", "site"), "carries": ("port", "label")}
    links = {}
    for edge in model["relations"]:
        kind = edge["type"]
        if kind not in allowed or tuple(nodes[edge[k]]["kind"] for k in ("source", "target")) != allowed[kind]:
            raise ValueError("Unsupported or mistyped relation")
        links.setdefault((edge["source"], kind), []).append(edge["target"])
    if links.get((tensor["id"], "over")) != [groups["field"][0]["id"]]:
        raise ValueError("Tensor must name its coefficient field")
    if set(links.get((tensor["id"], "has_port"), [])) != {p["id"] for p in groups["port"]}:
        raise ValueError("Tensor must own every port")
    by_site = {s: [] for s in order}
    port_labels = {}
    for port in groups["port"]:
        pid = port["id"]
        if len(links.get((pid, "placed_at"), [])) != 1 or len(links.get((pid, "carries"), [])) != 1:
            raise ValueError("Every port needs exactly one site and one label")
        by_site[links[pid, "placed_at"][0]].append(port)
        port_labels[pid] = links[pid, "carries"][0]
    ports = []
    for site in order:
        local = by_site[site]
        if not local or any(type(p.get("slot")) is not int for p in local):
            raise ValueError("Every site requires ordered ports")
        local.sort(key=lambda p: p["slot"])
        if [p["slot"] for p in local] != list(range(len(local))):
            raise ValueError("Port slots must be unique and contiguous")
        ports.extend(p["id"] for p in local)
    label_sites = {}
    for label in groups["label"]:
        members = [p for p in ports if port_labels[p] == label["id"]]
        sites = [links[p, "placed_at"][0] for p in members]
        if len(sites) not in (2, 3) or len(set(sites)) != len(sites):
            raise ValueError("Each shared label needs two or three distinct sites")
        label_sites[label["id"]] = sites
    return nodes, order, by_site, ports, port_labels, label_sites


def evaluate(model):
    """Enumerate coefficients from equality constraints and price each factor."""
    nodes, order, by_site, ports, port_labels, label_sites = decode(model)
    support = []
    for values in product((0, 1), repeat=len(ports)):
        assignment = dict(zip(ports, values))
        if all(len({assignment[p] for p in ports if port_labels[p] == label}) == 1 for label in label_sites):
            support.append(list(values))
    costs = []
    for label, sites in sorted(label_sites.items()):
        points = [nodes[s]["coordinates"] for s in sites]
        distances = [math.dist(a, b) for a, b in combinations(points, 2)]
        # For 2 sites W=distance. For 3 planar sites W=perimeter/2,
        # also valid for collinear or coincident sites with the doubled boundary.
        width = distances[0] if len(points) == 2 else sum(distances) / 2
        costs.append({"label": label, "sites": sites, "mean_width": width,
                      "log2_dimension": 1, "cost": width,
                      "rule": "Theorem 1.1(1), PDF p2; planar mean width, p27"})
    return {"site_order": [nodes[s]["name"] for s in order], "port_order": ports,
            "local_dimensions": {nodes[s]["name"]: 2 ** len(by_site[s]) for s in order},
            "coefficient_field": "Q", "coefficient_rule": "1 for listed assignments, 0 for all other binary assignments",
            "nonzero_assignments": support, "total_coefficients": 2 ** len(ports),
            "factor_costs": costs, "cost": sum(c["cost"] for c in costs),
            "composition_rule": "H is additive on tensor products, PDF p7"}


def run_demo(record):
    results = []
    for example in record["examples"]:
        graph = build_graph(example, DEFAULT_SITES)
        before = evaluate(graph)
        # Exercise existing identity-transform code, then serialize and reload.
        identity = _compute_graph(graph, "identity", {})
        restored = json.loads(canonical(identity["output_model"]))
        after = evaluate(restored)
        if restored != graph or after != before or not identity["canonical_exact"]:
            raise ValueError("Graph round trip changed the representation or its evaluation")
        # An induced sites-only view is a valid generic graph but cannot be priced.
        site_ids = [n["id"] for n in graph["entities"] if n["kind"] == "site"]
        projected = _compute_graph(graph, "project_entities", {"entity_ids": site_ids})["output_model"]
        _graph(projected, {PAPER})
        try:
            evaluate(projected)
        except ValueError as error:
            rejection = str(error)
        else:
            raise ValueError("Lost tensor structure was silently accepted")
        results.append({"example_id": example["id"], "graph": restored, "evaluation": after,
                        "exact_round_trip": True, "sites_only_rejected": rejection})
    return {"purpose": "Executable reproduction of the two Figure 1 structures, not independent validation of the theorem",
            "source": {k: record["source"][k] for k in ("title", "sha256", "url") if k in record["source"]},
            "chosen_coordinates": DEFAULT_SITES, "results": results}


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--record", type=Path, default=DEFAULT_RECORD)
    args = parser.parse_args(argv)
    print(json.dumps(run_demo(json.loads(args.record.read_text())), indent=2, allow_nan=False))


if __name__ == "__main__":
    main()
