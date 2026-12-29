---
title: "Epimechanics - Applications"
description: >-
  Domain-specific applications of the Epimechanics framework, from household entropy to organizational
  efficiency to AI scaling laws. Each document imports the framework's grammar and fills it with
  domain-specific vocabulary. Organized as a tree of questions, from general to specific.
date: 2026-03-17T00:00:00.000Z
draft: false
author:
  name: "Ian Derrington"
authors:
  - name: "Ian Derrington"
  - name: "Parnian Barekatain"
contentType: article
series: "Epimechanics"
categories:
  - Systems thinking
  - Applications
tags:
  - Epimechanics
  - Applications
coverImage:
  url: ./images/applications-cover-1.png
  alt: "Abstract network of interconnected domains - organizational, cognitive, biological - unified by mechanical grammar"
tts:
  enabled: true
  provider: openai
  voice: onyx
  enableSpeed: true
  enableProgress: true
---

> **Status: Draft.** These applications are written but not empirically validated. Each needs domain-specific data to test its predictions.

## What These Are

The [Epimechanics series](../theory/index.md) develops a framework — grammar for describing how representations change under forces across any substrate. These application documents test whether that grammar generates real sentences. Each imports the framework's structural relationships (state, mass, force, energy, coupling, temperature, entropy, free energy) and fills them with domain-specific vocabulary.

The litmus test: **does Epimechanics generate a prediction that the domain-specific theory alone does NOT make?** If not, it is relabeling. Sections are tagged: **relabeling** (renaming known concepts), **structural** (predictions from the grammar), or **novel** (predictions that neither domain theory nor physics alone would generate).

The applications form a tree. It starts from the one question that the project tests. Each general question below it names something that might help predict what happens next, whatever the thing is made of. Each specific question is one case. Testing whether any of this helps is the work of the project.

**Which description of a changing thing predicts it best?**

- **Draft, not tested:** a page describes the idea. This project has not tested it.
- **Tested twice:** this project ran the test two times.
- **Planned:** there is no page yet.

---

## Describing and choosing

### When is a simpler description good enough?

What it uses from Epimechanics: the cost $C(X, \varepsilon)$ of predicting to the accuracy that is needed.

| Question | Where | State |
|---|---|---|
| When is it enough to track a cell’s chemistry rather than every atom? | [Part 0, section 6](../theory/00_prelude.md#6-the-representational-efficiency-conjecture) | Draft, not tested |
| When are Newton’s laws enough, and when is general relativity needed? | [Part 0, section 6](../theory/00_prelude.md#6-the-representational-efficiency-conjecture) | Draft, not tested |

### When should an answer be kept rather than worked out again?

What it uses: a stored link from situation to action, compared with planning from a belief state. Both come from decision research. Epimechanics adds $\mu_{\text{meta}}$, which says whether the thing represents its own policy.

| Question | Where | State |
|---|---|---|
| When should a person act on habit rather than think a choice through? | [Decision and Trajectory, 3.4](./decision_and_trajectory.md#34-habitual-vs-deliberative-policy) | Draft, not tested |
| When should an AI model store the result of arithmetic rather than calculate it? | No page yet | Planned |

### When should something act before it knows everything?

What it uses: the belief state $b$, from decision research. Epimechanics gives it a mass. This branch covers only things that model their surroundings.

| Question | Where | State |
|---|---|---|
| When should an automated helper release a payment rather than hold it? | [The payment test](../experiments/control-exchange-decision-pilot.md) | Tested twice, on made-up cases. Neither method did better |
| When should you try something new rather than use what you know? | [Decision and Trajectory, 3.3](./decision_and_trajectory.md#33-stochastic-policies-and-exploration) | Draft, not tested |
| When does a nation respond well to a crisis even though its institutions see it differently? | [Decision and Trajectory, 6.2](./decision_and_trajectory.md#62-a-nation-responding-to-a-crisis) | Draft, not tested |

| Topic | Core concept | Status | Connected blog posts |
|---|---|---|---|
| [**Decision and Trajectory**](./decision_and_trajectory.md) | POMDP-Epimechanics duality; belief state inertia; soul as reward signal | Draft | [Digital Souls Series](https://www.ian.ceo/musings/the_future/digital_souls), [Intelligence as Representation](https://www.ian.ceo/musings/the_future/digital_souls/01_intelligence_as_entity) |

---

## One thing changing

### When is a thing hard to change?

What it uses from Epimechanics: mass $\mathcal{M}$.

| Question | Where | State |
|---|---|---|
| When does a molecule take more energy to break apart? | [Part 5, 4.2, P14](../theory/05_ontology_and_open_questions.md#42-testable-predictions-many-entity--social-level) | Draft, not tested |
| When does an argument shift a deeply held belief more: when it targets the dominant component, or a minor one? | [Part 5, 4.1, P1](../theory/05_ontology_and_open_questions.md#41-testable-predictions-individual-entity-level) | Draft, not tested |
| When does a person committed to a career change direction? | [Decision and Trajectory, 6.1](./decision_and_trajectory.md#61-a-person-choosing-a-career) | Draft, not tested |
| When is an organization harder to reform: with few levels and processes, or with many? | [Part 5, 4.2, P15](../theory/05_ontology_and_open_questions.md#42-testable-predictions-many-entity--social-level) | Draft, not tested |

| Topic | Core concept | Status | Connected blog posts |
|---|---|---|---|
| **Belief Dynamics and Persuasion** | Decomposition of $\mathcal{M}_{\text{belief}}$ into components; force-matching | Planned | [Frequency Bias Effect](https://www.ian.ceo/musings/building_code/semantic_marginalization), [Inter-Agent Economics](https://www.ian.ceo/musings/building_code) |

### When does effort become useful change, and when is it lost?

What it uses from Epimechanics: free energy $\mathcal{F}$, entropy $S$ and viscosity $\mu$.

| Question | Where | State |
|---|---|---|
| When does more coordination help an organization, and when does it slow it down? | [Efficiency Limits, 4.2](./efficiency_limits.md#42-prediction-optimal-viscosity---the-goldilocks-zone) | Draft, not tested |
| When should a team share what it already knows rather than produce more? | [Efficiency Limits, 4.3](./efficiency_limits.md#43-prediction-waste-form-determines-intervention) | Draft, not tested |

| Topic | Core concept | Status | Connected blog posts |
|---|---|---|---|
| [**Efficiency Limits for Organizations**](./efficiency_limits.md) | Carnot ceiling $\eta_{\max} = 1 - \mathcal{T}_{\text{env}}/\mathcal{T}_{\text{input}}$; waste taxonomy; optimal viscosity | Draft | [Lightbulb in a Closet](https://www.ian.ceo/musings/lightbulb_in_a_closet), [Feedback Loops](https://www.ian.ceo/musings/building_code) |
| **Unshared Knowledge as Waste Heat** | Creation without sharing = energy dissipated without doing work | Planned | [Lightbulb in a Closet](https://www.ian.ceo/musings/lightbulb_in_a_closet), [Token Economy](https://www.ian.ceo/musings/the_future/the_token_economy) |
| **Entropy in the Household** | Entropy $S$, free energy $\mathcal{F}$, maintenance cost | Planned | [Daily Entropy](https://www.ian.ceo/musings/existence_physics_and_life/physics_of_common_sense/daily_entropy), [Daily Physics](https://www.ian.ceo/musings/existence_physics_and_life/physics_of_common_sense/daily_physics), [Time Destroyers](https://www.ian.ceo/musings/existence_physics_and_life/physics_of_common_sense/time_destroyers) |
| **The Cost of Owning Things** | Maintenance cost depends not on causal density $\mathcal{M}$ but on *stability basin depth* and *entropy production rate* - a well-built house (high $\mathcal{M}$, deep basin) costs less to maintain than a cheap one (lower $\mathcal{M}$, shallow basin). Requires the "atomic" decomposition of $\mathcal{M}$. | Planned | [Entropy, Durability, and Complexity](https://www.ian.ceo/musings/existence_physics_and_life/physics_of_common_sense/entropy_durability_and_complexity), [Thermodynamics of System Resilience](https://www.ian.ceo/musings/existence_physics_and_life/physics_of_common_sense/thermodynamics_of_systems) |
| **Future Cost of Decisions** | Every decision creates an entity (a commitment) whose ongoing cost depends on its entropy production rate and stability - buying a house, having a child, taking a job each creates structure that resists future state change ($\mathcal{M}$) AND generates ongoing entropy that must be managed | Planned | [The Cost of Being Moral](https://www.ian.ceo/musings/the_cost_of_being_moral) |

### When does changing the surroundings work better than pushing?

What it uses from Epimechanics: the potential $V(X)$ and the field $\Phi(x)$, compared with a force $F$.

| Question | Where | State |
|---|---|---|
| When does redesigning an institution last longer than a mandate? | [Part 5, 4.3, P10](../theory/05_ontology_and_open_questions.md#43-governance-and-policy-utility) | Draft, not tested |
| When does moving to another country change how a person acts? | [Part 1, section 6](../theory/01_generalized_mechanics.md#6-fields-as-domains-of-influence) | Draft, not tested |

| Topic | Core concept | Status | Connected blog posts |
|---|---|---|---|
| **Power Structure Dynamics** | Forces, fields, and coupling in governance; viscosity of institutions | Planned | [Governance Series](https://www.ian.ceo/musings/the_future/governance), [Illusion of Balance](https://www.ian.ceo/musings/the_future/governance/part_1_illusion_of_balance), [Three Types of Power](https://www.ian.ceo/musings/the_future/governance/part_2_three_types_of_power) |
| **Perverse Incentives as Field Distortion** | Misaligned reward = distorted potential landscape $V(X)$; entities optimize for the wrong attractor | Planned | [Perverse Incentives of AI Agents](https://www.ian.ceo/musings/the_future/intelligent_organizations/the_perverse_incentives_of_ai_agents), [Sycophantic Code Machine](https://www.ian.ceo/musings/building_code/the-sycophantic-code-machine) |
| **Moloch as Turbulent Attractor** | Molochian dynamics = high-$Re$ turbulence in the coordination state space; entities trapped in locally optimal but globally destructive equilibria | Planned | Moloch Series, Molochian AI, [Battle of Good and Bad AI](https://www.ian.ceo/musings/the_future/the_battle_of_good_and_bad_ai) |

---

## Things together

### When do many parts act as one?

What it uses from Epimechanics: causal emergence, $EI(\text{macro}) > EI(\text{micro})$, and coupling inside the group.

| Question | Where | State |
|---|---|---|
| When does a mixture of chemicals start to sustain itself? | [Part 1c, section 3](../theory/01c_thermodynamic_emergence_of_life.md#3-the-phase-transition-to-autocatalysis) | Draft, not tested |
| When does a company act as one thing? | [Companies as Auto-Causal Entities, formal claim](./companies_as_entities.md#companies-as-meta-entities-the-formal-claim) | Draft, not tested |
| When do an AI system and its users count as one thing? | [Part 2, section 5.2](../theory/02_meta_entities.md#52-when-does-an-ai-system-become-a-meta-entity) | Draft, not tested |

| Topic | Core concept | Status | Connected blog posts |
|---|---|---|---|
| [**Companies as Auto-Causal Entities**](./companies_as_entities.md) | Companies as meta-entities with bonds, loops, keystones; explicit genome as bond-loop manifest; three substrates and coupling tensor $\Gamma_{ij}$ | Draft | — |
| **Intelligent Organizations as Meta-Entities** | When does a team/company earn entity status? $EI(\text{macro}) > EI(\text{micro})$ | Planned | [Building a Conscious Organization](https://www.ian.ceo/musings/the_future/intelligent_organizations), [Recursive Companies](https://www.ian.ceo/musings/the_future/intelligent_organizations), [Organizations as Code](https://www.ian.ceo/musings/the_future/intelligent_organizations) |

### When does relying on something else help, and when does it harm?

What it uses from Epimechanics: coupling $T^i{}_j$ to the outside.

| Question | Where | State |
|---|---|---|
| When should a country keep making something itself rather than import it more cheaply? | [Part 2.5, section 4b](../theory/02_5_entity_interaction.md#4b-the-dependency-trap) | Draft, not tested |
| When does cheap paint with lead do harm that shows only years later? | [Part 2.5, section 4c](../theory/02_5_entity_interaction.md#4c-bond-degrading-imports-the-lead-example) | Draft, not tested |

| Topic | Core concept | Status | Connected blog posts |
|---|---|---|---|
| **Costly Signaling and Adversarial Coupling** | Cost sets the fidelity ceiling of a coupling whose sender is incentivized to misrepresent; handicap principle, persistence-for-propagation ($T_{\text{local}}$ for $\mathbf{R}$), and the conflict-of-interest cost law | Draft, not published | — |

---

## Lasting and ending

### When does a thing last?

What it uses from Epimechanics: persistence $\rho_{\text{ac}}$ and the footprint $\mathbf{R}(E,t)$.

| Question | Where | State |
|---|---|---|
| When does losing one key person threaten a whole company? | [Companies as Auto-Causal Entities, keystone bonds](./companies_as_entities.md#keystone-bonds-in-companies) | Draft, not tested |
| When does a person’s influence last after their death? | [Part 4, section 5](../theory/04_time_and_soul.md#b-a-person) | Draft, not tested |

| Topic | Core concept | Status | Connected blog posts |
|---|---|---|---|
| **Robustness vs. Assembly Cost** | Ratio $E_{\text{disassembly}} / E_{\text{assembly}}$ as a robustness metric; fragile = low ratio, antifragile = ratio increases under stress | Planned | [Assembly vs Growth](https://www.ian.ceo/musings/existence_physics_and_life/assembly-vs-growth) |
| **The Existential Imperative** | Entities that maximize $T_{\text{nonlocal}}$ = entities whose patterns persist; alignment = ensuring AI soul-sign is positive | Planned | [Only Existence Matters](https://www.ian.ceo/musings/existence_physics_and_life/only_existence_matters), [Collaboration for Existence](https://www.ian.ceo/musings/the_future/beyond_utility_ais_existential_imperative), [Great Waste of Existence](https://www.ian.ceo/musings/existence_physics_and_life/the-great-waste-of-existence) |

### When does change come suddenly rather than gradually?

What it uses from Epimechanics: phase transitions.

| Question | Where | State |
|---|---|---|
| When does a fast-growing organization break down suddenly rather than gradually? | [Efficiency Limits, 4.2](./efficiency_limits.md#42-prediction-optimal-viscosity---the-goldilocks-zone) | Draft, not tested |
| When does public agreement tip into division, and what shows first? | [Part 5, 4.2, P5](../theory/05_ontology_and_open_questions.md#42-testable-predictions-many-entity--social-level) | Draft, not tested |

| Topic | Core concept | Status | Connected blog posts |
|---|---|---|---|
| **AI Scaling Laws as Thermodynamics** | Power-law scaling as near-criticality signature; Chinchilla as free energy maximum; emergence as phase transition with early-warning signatures | Planned | [Information Pollution](https://www.ian.ceo/musings/the_future), [LLM Survival Intelligence](https://www.ian.ceo/musings/existence_physics_and_life/llm-survival-intelligence) |
| **Civilizational Phase Transitions** | Turchin's cliodynamics as estimated transition function; early-warning signals for institutional collapse | Planned | [Governance Series](https://www.ian.ceo/musings/the_future/governance) |

---

## Not placed yet

This topic is about what to measure. It has no question of its own yet.

| Topic | Core concept | Status | Connected blog posts |
|---|---|---|---|
| **Digital Entities and AI Consciousness** | $C_{\text{AI}}$ measurement; agency conditions; representational footprint of AI systems | Planned | [Digital Souls I-III](https://www.ian.ceo/musings/the_future/digital_souls), [Consciousness Invasion](https://www.ian.ceo/musings/the_future/the-consciousness-invasion), [Abstraction Fallacy](https://www.ian.ceo/musings/existence_physics_and_life/analysis/the_abstraction_fallacy_is_a_tautology), [Scales of Consciousness](https://www.ian.ceo/musings/existence_physics_and_life/timescales_of_intelligence) |

---

## Key Concepts

- $\mathcal{M}$ as resistance to state change (NOT the same as maintenance cost - a diamond has high $\mathcal{M}$ and near-zero maintenance)
- $S$ as disorder (the natural tendency toward mess)
- $\mathcal{F} = E - \mathcal{T}S$ as capacity for directed change (how much of your effort actually accomplishes something vs. fights entropy)
- $E_{\text{int}}$ as stored structure (the energy locked into maintaining an entity's existence)
- $T^i{}_j$ coupling tensor (how stress in one domain cascades into others)
- $\mathcal{T}$, $P$, $\mu$, $Re$ (thermodynamic quantities for organizations: temperature, pressure, viscosity, Reynolds number)
- $EI(\text{macro}) > EI(\text{micro})$ (causal emergence - when the group is more than its parts)
- Phase transitions (consensus → polarization, stability → crisis)
- $\dot{\mathcal{M}}\dot{X}$ cross-term (pruning during training)
- Phase transitions and early-warning signatures in training dynamics
- $C$, $I$, $A$ applied to AI systems
- $\mathbf{R}(E,t)$ - representational footprint of AI systems on human trajectories
- Soul $\mathbf{R}(E,t)$ and non-local time $T_{\text{nonlocal}}$ (civilizational legacy)
- Meta-entity dynamics (nations, religions, ideologies as entities with mass, momentum, coupling)
- Thermodynamic limits on civilizational efficiency
- The Representational Efficiency principle (the representations that remain extant predict at near-minimal computational cost)

---

## Cross-Cutting Concepts

Several Epimechanics concepts cut across all sizes, from everyday life to civilizations:

| Concept | Everyday Example | Organizational Example | AI Example | Civilizational Example |
|---|---|---|---|---|
| **Mass $\mathcal{M}$** | A habit is hard to break (high $\mathcal{M}$) | An institution resists reform | A trained model resists fine-tuning | A cultural norm persists for centuries |
| **Force $F$** | A persuasive argument | A policy mandate | A gradient update | A social movement |
| **Entropy $S$** | Your desk gets messy | Teams lose alignment | Model drift | Cultural fragmentation |
| **Free energy $\mathcal{F}$** | Energy left after chores | Budget after overhead | Compute after infrastructure | Resources after maintenance |
| **Coupling $T^i{}_j$** | Work stress → health | Economic shock → morale | Training data → model behavior | Trade policy → cultural change |
| **Robustness ratio** | A cheap tool breaks easily | A brittle org collapses under stress | An overfit model fails on new data | A rigid civilization can't adapt |

---

## The Litmus Test

Every application must answer: **does Epimechanics generate a prediction that the domain-specific theory alone does NOT make?** If the answer is no - if the application merely relabels known concepts in mechanical notation - it is not an application of the framework. It is decoration.

The tagging system enforces this discipline:
- **Relabeling** - known concept in new notation (no new insight)
- **Structural** - prediction from the grammar regardless of domain
- **Novel** - prediction that neither domain theory nor physics alone would generate

---

[← Back to Epimechanics Series Overview](../theory/index.md)
