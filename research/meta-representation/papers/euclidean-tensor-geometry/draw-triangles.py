"""Render the saved executable graphs. Run with Python; uses repo's sharp for PNG.

Layout is schematic. Relationships, dimensions, costs and the loss projection
are read from triangle-demo.json and checked against the existing evaluator.
"""
from html import escape
from itertools import combinations
import json
import math
from pathlib import Path
import subprocess
import sys

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[3]
sys.path.insert(0, str(ROOT / "engine"))
from epiphysics.tensor_triangles import decode, evaluate

data = json.loads((HERE / "triangle-demo.json").read_text())
parts = ['<svg xmlns="http://www.w3.org/2000/svg" width="1440" height="1290" viewBox="0 0 1440 1290" role="img" aria-labelledby="title desc">',
         '<title id="title">Two triangle tensors and what a site-only view loses</title>',
         '<desc id="desc">Left: one binary label i connects ports A.i, B.i, C.i, with cost 6. Right: independent labels i_AB, j_BC, k_CA connect six ports, with cost 12. Both project to the same weighted triangle when ports and label identity are discarded, so that projection cannot determine the original cost.</desc>',
         '<rect width="1440" height="1290" fill="#ffffff"/>',
         '<g font-family="Arial, Helvetica, sans-serif" fill="#182631">']
INK, GRAY, BLUE, ORANGE, GREEN = '#182631', '#78858e', '#1766a4', '#ad501d', '#197862'


def text(x, y, value, size=20, anchor='start', fill=INK, weight=400):
    parts.append(f'<text x="{x}" y="{y}" font-size="{size}" text-anchor="{anchor}" fill="{fill}" font-weight="{weight}">{escape(str(value))}</text>')


def line(a, b, color=GRAY, width=2, dash=False):
    extra = ' stroke-dasharray="5 6"' if dash else ''
    parts.append(f'<line x1="{a[0]}" y1="{a[1]}" x2="{b[0]}" y2="{b[1]}" stroke="{color}" stroke-width="{width}"{extra}/>')


def rect(x, y, w, h, fill, stroke='none', radius=8):
    parts.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{radius}" fill="{fill}" stroke="{stroke}"/>')


def port(x, y, name, label, color, dx, dy, anchor='start'):
    parts.append(f'<circle cx="{x}" cy="{y}" r="7" fill="#ffffff" stroke="{color}" stroke-width="3"><title>{escape(name)} carries {escape(label)}</title></circle>')
    text(x+dx, y+dy, name.removeprefix('port:'), 18, anchor)


def label_node(x, y, name, color):
    parts.append(f'<path d="M {x-52} {y} L {x} {y-30} L {x+52} {y} L {x} {y+30} Z" fill="#ffffff" stroke="{color}" stroke-width="2.5"/>')
    text(x, y+6, name.removeprefix('label:'), 18, 'middle', color, 600)


text(48, 48, 'Two triangle tensors', 34, weight=600)
geometry = data['chosen_coordinates']
lengths = {a+b: math.dist(geometry[a], geometry[b]) for a, b in combinations('ABC', 2)}
coordinate_text = ', '.join(f'{s}=({p[0]:g},{p[1]:g})' for s, p in geometry.items())
text(48, 84, f'Same sites: {coordinate_text}. Side lengths {lengths["AB"]:g}, {lengths["BC"]:g}, {lengths["AC"]:g}; perimeter P={sum(lengths.values()):g}.', 21)
text(48, 115, 'Boxes = sites   •   circles = ports   •   diamonds = shared labels   •   colored lines = label membership', 18, fill=GRAY)
line((720, 150), (720, 1090), '#d7dfe4', 1)

site_layout = {'site:A': (180, 555), 'site:B': (520, 555), 'site:C': (180, 255)}
layouts = [
    ({'port:A.i': (230, 513, -15, -10, 'end'), 'port:B.i': (470, 513, 15, -10, 'start'),
      'port:C.i': (230, 297, 28, 8, 'start')}, {'label:i': (340, 405, BLUE)}),
    ({'port:A.ab': (250, 555, 10, -16, 'start'), 'port:B.ab': (450, 555, -10, -16, 'end'),
      'port:B.bc': (490, 513, 15, -10, 'start'), 'port:C.bc': (210, 297, 28, 8, 'start'),
      'port:C.ca': (150, 297, -15, 24, 'end'), 'port:A.ca': (150, 513, -15, -10, 'end')},
     {'label:i_AB': (350, 555, BLUE), 'label:j_BC': (370, 405, ORANGE), 'label:k_CA': (150, 405, GREEN)})]

projections = []
for index, result in enumerate(data['results']):
    offset = index * 720
    graph, ev = result['graph'], result['evaluation']
    assert evaluate(graph) == ev, 'Saved costs or coefficients differ from executable graph'
    nodes, order, by_site, ports, port_labels, label_sites = decode(graph)
    assert {nodes[s]['name']: nodes[s]['coordinates'] for s in order} == geometry
    positions, labels = layouts[index]
    assert set(positions) == set(ports)
    assert set(labels) == set(label_sites)
    text(offset+48, 170, ['One common label', 'Three independent labels'][index], 27, weight=600)
    text(offset+48, 202, f'{len(labels)} binary label{"s" if len(labels) > 1 else ""}  ·  {len(ports)} ports  ·  {len(ev["nonzero_assignments"])} allowed assignments', 20)
    # Connections follow the stored carries relationships, not the drawing layout.
    for pid in ports:
        px, py, *_ = positions[pid]
        lx, ly, color = labels[port_labels[pid]]
        line((offset+px, py), (offset+lx, ly), color, 3)
    for sid in order:
        sx, sy = site_layout[sid]
        for p in by_site[sid]:
            px, py, *_ = positions[p['id']]
            assert abs(px-sx) <= 70 and abs(py-sy) <= 42
        rect(offset+sx-70, sy-42, 140, 84, '#f2f5f7', '#c7d0d7')
        text(offset+sx, sy-4, nodes[sid]['name'], 27, 'middle', weight=600)
        text(offset+sx, sy+23, f'dimension {ev["local_dimensions"][nodes[sid]["name"]]}', 17, 'middle')
    for pid in ports:
        px, py, dx, dy, anchor = positions[pid]
        color = labels[port_labels[pid]][2]
        port(offset+px, py, pid, port_labels[pid], color, dx, dy, anchor)
    for lid, (lx, ly, color) in labels.items():
        label_node(offset+lx, ly, lid, color)
    explanation = ['All three ports carry the same i ∈ {0,1}.',
                   'i_AB, j_BC and k_CA vary independently.'][index]
    text(offset+48, 635, explanation, 21)
    rect(offset+48, 657, 624, 113, '#f2f5f7')
    text(offset+68, 686, ['Shared binary label: mean width × log₂(2)', 'Independent wires: add their three costs'][index], 20)
    costs = {c['label']: c['cost'] for c in ev['factor_costs']}
    formula = f'H = ({lengths["AB"]:g} + {lengths["AC"]:g} + {lengths["BC"]:g}) / 2 = {ev["cost"]:g}' if index == 0 else f'H = {costs["label:i_AB"]:g} + {costs["label:j_BC"]:g} + {costs["label:k_CA"]:g} = {ev["cost"]:g}'
    text(offset+68, 727, formula, 29, weight=600)
    cost_note = 'Theorem 1.1: H(Δ) = W × 1' if index == 0 else '; '.join(f'{lid.removeprefix("label:")} costs {cost:g}' for lid, cost in costs.items())
    text(offset+68, 752, cost_note, 17, fill=GRAY)
    text(offset+360, 811, '↓  Keep only pairwise site connections', 21, 'middle')
    projected = {tuple(sorted((nodes[a]['name'], nodes[b]['name'])))
                 for sites in label_sites.values() for a, b in combinations(sites, 2)}
    projections.append(projected)
    simple = {'A': (180, 1025), 'B': (520, 1025), 'C': (180, 865)}
    distances = {}
    for a, b in projected:
        line((offset+simple[a][0], simple[a][1]), (offset+simple[b][0], simple[b][1]), GRAY, 2.5)
        distances[a+b] = math.dist(nodes['site:'+a]['coordinates'], nodes['site:'+b]['coordinates'])
    for name, (sx, sy) in simple.items():
        parts.append(f'<circle cx="{offset+sx}" cy="{sy}" r="23" fill="#ffffff" stroke="{GRAY}" stroke-width="2"/>')
        text(offset+sx, sy+7, name, 22, 'middle')
    text(offset+350, 1058, f'AB = {distances["AB"]:g}', 18, 'middle')
    text(offset+120, 950, f'AC = {distances["AC"]:g}', 18, 'middle')
    text(offset+390, 932, f'BC = {distances["BC"]:g}', 18, 'middle')

assert projections[0] == projections[1] == {('A', 'B'), ('A', 'C'), ('B', 'C')}
line((48, 1090), (1392, 1090), '#d7dfe4', 1)
text(720, 1133, 'Identical simplified graphs. The original cost can no longer be determined.', 25, 'middle', weight=600)
text(720, 1170, 'Kept: sites, pairwise connections and distances.', 21, 'middle')
text(720, 1202, 'Lost: label identities, port grouping, local dimensions and allowed assignments.', 21, 'middle')
text(48, 1250, 'Source: paper Figure 1 and Theorem 1.1, p. 2; executable triangle-demo.json. Layouts are schematic, not to scale.', 17, fill=GRAY)
text(48, 1276, 'Both tensors have coefficients over Q. Displayed costs are mathematical spectral prices.', 17, fill=GRAY)
parts.append('</g></svg>')
svg = HERE / 'triangles.svg'
svg.write_text('\n'.join(parts))
subprocess.run(['node', '-e', "require('sharp')(process.argv[1]).png().toFile(process.argv[2]).catch(e=>{console.error(e);process.exit(1)})",
                str(svg), str(HERE / 'triangles.png')], cwd=ROOT, check=True)
print('Rendered both executable graphs: 9 ports, 4 labels; matching simplified projections; costs 6 and 12.')
