# Measurable definitions for an organization: mass, force, energy, power

Working note, 2026-12-11. Draft for the owner to correct.

Owner request (2026-12-07): "all the concepts of physics could be directly mapped to things at the level of organizations or definitions, and see how we define those accurately in a manner that is somehow measurable. Energy is the capacity for change, not the rate of change. It's like power."

Owner note (2026-12-11): "noting that we have differnet considerations of what those are."

My reading of the second note: each quantity has more than one definition in the theory pages, so the table lists every reading and does not pick one. If the note means something else, this draft needs a correction.

Rule used: every row comes from a page in this repo, cited by file and line. Where no page gives an observable for an organization, the cell says "none recorded". Nothing here is a new proposal.

Paths: `GM` = `docs/theory/01_generalized_mechanics.md`, `P3` = `docs/theory/03_intelligence_consciousness_agency.md`, `P5` = `docs/theory/05_ontology_and_open_questions.md`, `EI` = `docs/theory/02_5_entity_interaction.md`, `GL` = `docs/theory/glossary.md`, `EL` = `docs/applications/efficiency_limits.md`, `CE` = `docs/applications/companies_as_entities.md`.

## State and rate (needed by every row below)

| Quantity | Definition in the theory | Observable recorded for an organization | Source |
|---|---|---|---|
| State $X$ | A representation of the entity | none recorded as a fixed coordinate set for an organization | GM section 1 |
| Rate $\dot{X}$ | $v_X = dX/dt$ | none recorded for an organization. The page gives price change for an economy | GM:217-235 |
| Metric $g_{ij}$ | Sets what "distance" and "speed" mean in the state space | none recorded. The page calls it "a non-trivial structural choice" | GM:404 |

Consequence: every quantity that contains $\dot{X}$ or $\lvert\dot{X}\rvert^2$ (momentum, force, kinetic energy, power) has no number for an organization until $X$ and the metric are chosen.

## Mass $\mathcal{M}$

Definition: integral of causal density over the entity's region (GM:239-250, GL:60). The theory names four independent routes to it (GM:257). They are the "different considerations" for mass.

| Reading | What the theory says to measure | Observable recorded for an organization | Source |
|---|---|---|---|
| Structural | Characterize internal causal connections | "internal operational density: personnel structures, policy frameworks, contractual obligations, communication networks, cultural norms" | GM:257, GM:279 |
| Dynamic | Apply a perturbation, measure the response | "the force-time integral required to produce measurable state change (policy change latency, reform implementation time)" | GM:257, P5:523 |
| Energetic | Observe dissolution, measure released capacity | none recorded for an organization | GM:257 |
| Constructive | Count assembly steps | Social assembly index: "number of hierarchical levels × number of formalized processes × years of accumulated policy" | GM:257, P5:521-523 |

Status stated by the theory:
- Agreement between the four routes is "the framework's *aspiration*, not a current result" (GM:259).
- Only ordinal agreement is claimed: the routes should give correlated rankings (GM:259).
- Mass is a tensor $\mathcal{M}_{ij}$. The scalar is the isotropic case (GM:288). No page records a per-direction observable for an organization.

## Force $F$

| Reading | Definition | Observable recorded for an organization | Source |
|---|---|---|---|
| Rate of change of momentum | $F = dp/dt$, with $p = \mathcal{M}\dot{X}$ | none recorded as a direct measure | GM:325-341 |
| Expanded form | $F = \mathcal{M}\ddot{X} + \dot{\mathcal{M}}\dot{X}$ | Test only: compare reform during a crisis with reform during stability. The trajectories should differ by the $\dot{\mathcal{M}}\dot{X}$ term | GM:346-349, P5:459 |
| Inferred from response | Force-time integral needed for a measurable state change | Policy change latency, reform implementation time | P5:523 |

Open point: P5:523 uses the same force-time integral to measure mass (dynamic route). Used alone, it cannot give force and mass separately. The theory's answer is that mass must also be measured by a second route (GM:253-259).

## Energy (capacity for change)

Definition: "the capacity to do work: the capacity to produce change in X", $W = \int F \cdot dX$ (GM:369-371, GM:392). For an organization: "the institution's capacity to move its collective state X in the face of institutional inertia and external resistance" (GM:388).

| Reading | Definition | Observable recorded for an organization | Source |
|---|---|---|---|
| Work | $W = \int F \cdot dX$ | none recorded | GM:392 |
| Kinetic $T$ | $\frac{1}{2}\mathcal{M}_{ij}\dot{X}^i\dot{X}^j$ | none recorded for an organization. A test for a social system tracks $T$ over time | GM:397-406, P5:511 |
| Potential $V(X)$ | Energy stored in position within a field | "distance from equilibrium, operationalized as deviation from the mean-field minimum" (social system). CE classifies each bond as storing capacity or driving action | GM:410, P5:511, CE:148 |
| Internal $E_{\text{int}}$ | $\mathcal{M}c_{\mathcal{D}}^2$, energy that maintains the structure | none recorded. $c_{\mathcal{D}}$ for institutions is "bounded by decision cycles at ~days" | GM:284, GM:429 |
| Total input (application page) | "budget, labor-hours, attention" | Budget, labor-hours | EL:160 |
| Free energy $\mathcal{F}$ | $E_{\text{total}} - \mathcal{T}_{\text{org}} S_{\text{org}}$, the part available for directed work | Needs temperature and entropy. Proxies: context-switching rate, communication with no decision, variance in project velocity, slack | EL:138-160 |

Status stated by the theory:
- The temperature and entropy proxies are "proposals, not established measurements" (EL:132). Measurement is "the central measurement problem and it is not solved here" (EL:224).
- Energy is predicted to be not conserved in social state spaces (P5:404). The test is whether $T + V$ stays constant in stable periods and changes in shocks (P5:511).
- $V$ matters through the shape of the landscape, "not in converting everything to a single energy number" (GM:412).

## Power $\mathcal{P}$ (rate, not capacity)

| Reading | Definition | Observable recorded for an organization | Source |
|---|---|---|---|
| Rate of work | $\mathcal{P} = dW/dt = \mathbf{F} \cdot \mathbf{v}_X$ | none recorded | GL:172 |
| Outgoing causal power | Rate at which entity $E$ does work on entity $j$'s state | none recorded as a direct measure | GL:172, P3:199 |
| Survival threshold $\mathcal{P}_{\min}$ | Minimum power to repair bonds at the rate they degrade | Firm: "Fixed costs + depreciation", core loop "Revenue cycle" | EI:76-86 |
| Available power $\mathcal{P}_{\text{available}}$ | Total causal power the entity can draw on | none recorded | EI:80 |

The firm row of the survival threshold is the only place where a theory page gives an organization quantity in units a company already records (money per time).

## What the records leave open

1. No page fixes the state coordinates $X$ or the metric for an organization. Force, kinetic energy and power cannot have numbers until they are fixed.
2. Mass has three recorded observables for an organization (structural, dynamic, constructive) and no energetic one.
3. Energy has two recorded input measures (budget, labor-hours) from the application page. The theory page gives the definition and no observable.
4. Power has one recorded observable, the survival threshold of a firm.
5. `GM:387` defines a person's emotional energy as the "capacity to sustain $dX/dt$". Sustaining a rate against a restoring force for a duration is work, so the line agrees with the definition only if the duration is included. As written it can be read as power.
6. The same force-time integral is recorded for both force and mass (P5:523).

## Candidate state coordinates for a company (from the records)

Added 2026-12-11. The pages say a company has its own state variable $X_{\text{company}}$ (CE:95) and do not list its components. The items below are what the pages name. They are candidates for the owner to accept, change or reject, not a chosen set.

| Candidate group | What the page names | Countable today? | Source |
|---|---|---|---|
| Physical substrate | "employees, offices, servers, inventory, equipment" | Yes, as counts | CE:105 |
| Informational substrate | "contracts, codebases, process documents, org charts, legal filings, institutional memory systems" | Yes, as counts or sizes | CE:111 |
| Mimetic substrate | "culture, values, unwritten norms" passed on by imitation | No recorded measure | CE:117 |
| Macroscopic state | "total output, headcount, budget" | Yes | EL:150 |
| Bond endpoints | State variables that a bond connects, for example "customer complaint" to "resolution action" | Per bond, as event counts | CE:141 |
| Strategy, culture | The company-level description that the emergence criterion refers to | No recorded measure | CE:93 |

Notes:
- The coupling among the three substrates is a tensor $\Gamma_{ij}$ on the state (CE:123-127). It is not a state coordinate. Its proposed metrics are "process adherence, culture-values alignment, participation intensity" (CE:310).
- No page gives a metric $g_{ij}$ over these coordinates, so $\lvert\dot{X}\rvert$ still has no value even if the coordinates are accepted. Each coordinate has its own rate of change.
- With a countable coordinate, the per-coordinate rate $\dot{X}^i$ is measurable at once (for example headcount change per quarter). Force and kinetic energy also need the mass tensor entry for that direction, which has no recorded observable.

## Questions for the owner

- Is the reading of "different considerations" above correct (several definitions per quantity, all listed)?
- Which of the candidate state coordinates above should a company use first? Every rate quantity depends on the choice.

## Owner's stated main goal (2026-12-14)

Owner's words, verbatim: "the bigges tthign is long time forecasting of large-scale systems, countries, companies, etc in terms of their 'physical' constraitns noting that they can chnge (because it is a chaotic system) and semi-reflective"

My reading, not confirmed by the owner:

- The target is a forecast of what bounds a large system over a long horizon, and the path inside those bounds is secondary.
- The bounds can change with time.
- "semi-reflective" means reflexive: the forecast, or the system's own model of itself, changes the system.

Records that already address each part (PR = `docs/research/predictive_representation_dynamics.md`, GA = `docs/research/gap_analysis_universal_prediction_2026-06-10.md`, BF = `docs/theory/belief_field.md`):

| Part of the goal | What the record says | Source |
|---|---|---|
| Chaos limits the path forecast | No model beats the Lyapunov horizon for trajectory prediction; the prediction claim is horizon-relative | GA:82 |
| What to forecast past that horizon | "Switch from trajectory prediction to basin prediction at t > τ_L": basins of attraction and transition probabilities between them | PR:154-157 |
| Long horizons are irreversible | Long timescales hold regime changes, entity death and structural transformation; the Lagrangian needs the drift term `a_i` | PR:145-150 |
| Which level predicts at long horizons | "Regime-level agents dominate long-horizon prediction"; scoring must be per timescale | PR:565-570 |
| Reflexivity | The model is an entity coupled to the system; add a self-coupling term `κ_self` | PR:159-164 |
| Reflexivity in markets | Collective belief `V̂` modifies `V` (Soros) | BF:245 |
| Detection of reflexivity | Measure if accuracy falls after predictions become public | PR:610-611 |

What the records leave open for this goal:

- No record lists the constraints of a country. For a firm the records give `P_min` = "Fixed costs + depreciation" (EI:76-86) and the inputs "budget, labor-hours, attention" (EL:160).
- No record states how a constraint changes with time, or how to forecast that change.
- PR is marked "Conceptual architecture" (PR:644). No experiment has run on it.

## Owner's correction and base constraints (2026-12-14, later the same day)

Owner's words, verbatim: "semi-reflective means self-reflective and responsive (lifelike based on evironment, intelligent itself). The JEPA are tools fo rthese things and mayb egood representational systems no? constraints are derived from base physics on certain levels, but then some people believe insane things tha tdrive motion forward too. so we're working on a higher order theory  right?  So we need to consider how this could b emost useful. So yes w eneed to know these. the base constraints ar ematerial, energy, and the ability to create, convert, translate and other sourt of modalities tha tneed to be considered. Likely complex economic systems take all of this into account as well. I'm trying to figur eout how to imagine this theory usefully and functionally"

This replaces my earlier reading of "semi-reflective". The owner's meaning: the system reflects on itself, responds to its environment, and is itself intelligent. My earlier reading (the forecast changes the system) is one case of that and is not the main point.

Records that match each part (BF = `docs/theory/belief_field.md`, P5 = `docs/theory/05_ontology_and_open_questions.md`, CE = `docs/applications/companies_as_entities.md`):

| Owner's point | What the record says | Source |
|---|---|---|
| Constraints come from base physics | The actual potential field `V(X)`: "the real landscape of forces, attractors, barriers, and gradients". It exists whether or not the entity knows it | BF:45 |
| Beliefs drive motion | "The entity acts on V̂, not on V" | BF:49 |
| Beliefs that do not match the constraints | The gap `ΔV = V̂ − V` is "where the dynamics concentrate". The table names delusion, surprise, fragile, wasteful and inertia | BF:85-96 |
| Beliefs can change the constraints | A collective belief field can be self-fulfilling ("modifies V to match itself") or self-defeating | BF:324-336 |
| Self-reflective | Auto-modeling: "representation of the entity's own states" | P5:216 |
| Self-reflective and its effect on a forecast | Recursive causation: "the entity's state includes its model of its state". It "makes prediction harder from outside" | BF:270 |
| How to observe belief | Infer `V̂` from behavior ("what it prepares for, what it ignores") and `V` from outcomes | BF:98 |
| JEPA as a tool | Transformers and world models are described as belief-field generators. No page names JEPA | BF:364-376 |

The owner's list of base constraints, against the records:

| Owner's constraint | Nearest record | Fit |
|---|---|---|
| Material | Physical substrate: "employees, offices, servers, inventory, equipment" | CE:105. Direct |
| Energy | Energy definition (GM:369-371), firm `P_min` (EI:76-86), inputs "budget, labor-hours, attention" (EL:160) | Direct |
| Ability to create, convert, translate | Coupling tensor `Γ_ij` between the physical, informational and mimetic substrates | CE:123-127. Loose. The record defines coupling strength. It does not name creation, conversion or translation as constraints |

What the records leave open here:

- No record defines the ability to create, convert or translate as a measurable quantity.
- No record states how long a gap `ΔV` can last before the constraints correct it. A long-horizon forecast needs that quantity.
- No record connects these constraints to the models that economics already uses for material and energy limits.

## Candidate base constraints with data series (draft for the owner to choose)

Owner's request, verbatim: "So yes w eneed to know these. the base constraints ar ematerial, energy, and the ability to create, convert, translate and other sourt of modalities tha tneed to be considered."

Status of this section: every measure and data series below is my candidate. None comes from a page in this repo. I named the series from memory and did not open them in this session, so coverage years are approximate and unverified. Nothing here is fit for a visitor page until the owner chooses and the series are checked.

### Country

| Constraint | Candidate measure | Candidate public series | Approximate history |
|---|---|---|---|
| Material | Domestic material consumption, tonnes per year | UNEP International Resource Panel, Global Material Flows Database | 1970 onward |
| Material | Iron and steel production | Correlates of War, National Material Capabilities | 1816 onward |
| Energy | Primary energy consumption | Energy Institute, Statistical Review of World Energy | 1965 onward |
| Energy | Primary energy consumption | Correlates of War, National Material Capabilities | 1816 onward |
| Create | Gross fixed capital formation; research spending as a share of output | World Bank, World Development Indicators | 1960 onward |
| Convert | Energy used per unit of output (energy intensity) | World Bank, World Development Indicators | 1990 onward |
| Convert | Range of products a country can make (economic complexity index) | Harvard Growth Lab, Atlas of Economic Complexity | 1960s onward |
| Translate, reading A: move goods | Freight volume; logistics performance index | World Bank | 2007 onward for the index |
| Translate, reading B: move information between forms | Internet bandwidth and use | International Telecommunication Union | 1990s onward |
| Scale, for normalization | Population and output | Maddison Project Database | Centuries |

### Company

| Constraint | Candidate measure | Candidate public series |
|---|---|---|
| Material | Property, plant and equipment; inventory | Annual reports filed with the US Securities and Exchange Commission (EDGAR) |
| Energy | Energy purchased; the firm's survival threshold "Fixed costs + depreciation" (EI:76-86, from the records) | Annual reports; CDP climate disclosures for energy use |
| Create | Research and development expense; capital expenditure | Annual reports |
| Convert | Gross margin; revenue per unit of assets | Annual reports |
| Translate | No candidate until the owner states the meaning | |

### Points the owner must settle

- "Translate" has two readings above. They need different data.
- "Create" and "convert" overlap in these measures. A definition must separate them, or one must be dropped.
- Economics already uses several of these series: growth models with energy as an input, input-output tables, and the economic complexity index. A test must show what the two-field reading (`V` and `V̂`, BF:45-49) adds to those models.
- The Correlates of War series is the longest and already combines material and energy. It suits a first backtest over 100 years or more.

### Check of the series (2026-12-14, by web search)

This replaces "approximate and unverified" above for the series listed as checked. I read search results and source pages. I did not download any data file.

| Series | Result | Source |
|---|---|---|
| Correlates of War, National Material Capabilities | Checked. Version 6.0 covers 1816 to 2016, per state and year: total population, urban population, iron and steel production, energy consumption, military personnel, military expenditure. A version 7.0 is listed; I did not check its years | [v6.0](https://correlatesofwar.org/?p=326), [v7.0](https://correlatesofwar.org/data-sets/national-material-capabilities) |
| UNEP Global Material Flows Database | Checked. The December 2023 update covers 1970 to 2024 for more than 200 countries and territories, with domestic material consumption as a core indicator | [resourcepanel.org](https://resourcepanel.org/global-material-flows-database), [UN note](https://seea.un.org/node/3947) |
| Energy Institute, Statistical Review of World Energy | Checked. Primary energy consumption from 1965. Our World in Data republishes it as a file for 1965 to 2024 | [Our World in Data](https://ourworldindata.org/grapher/primary-energy-cons) |
| World Bank Logistics Performance Index | Checked. First edition November 2007, 150 countries, repeated about every two years. It is a short series | [lpi.worldbank.org](https://lpi.worldbank.org/report) |
| Maddison Project Database 2023 | Checked. Output per person and population for 169 countries, from year 1 to 2022. License CC BY 4.0 | [rug.nl](https://www.rug.nl/ggdc/historicaldevelopment/maddison/releases/maddison-project-database-2023?lang=en) |
| Atlas of Economic Complexity | Exists, with a data download page. Year range not confirmed | [atlas.hks.harvard.edu](https://atlas.hks.harvard.edu/data-downloads/) |
| World Bank World Development Indicators, International Telecommunication Union, EDGAR, CDP | Not checked in this session | |

Terms of use: the Correlates of War terms require a citation of each dataset in the form its page gives.

### Load check of the long country series (2026-12-14)

I downloaded version 7 of the National Material Capabilities data to a temporary folder and read the abridged file. It is not stored in this repo.

- 17,121 rows, 217 states, years 1816 to 2022.
- Columns: `stateabb`, `ccode`, `year`, `milex`, `milper`, `irst` (iron and steel), `pec` (primary energy consumption), `tpop`, `upop`, `cinc`, `version`.
- Sample, United States, `irst` and `pec`: 1816: 80 and 254. 1900: 10,352 and 256,081. 1950: 87,848 and 1,241,836. 2022: 80,535 and 3,436,075.
- Source: [correlatesofwar.org](https://correlatesofwar.org/data-sets/national-material-capabilities).

### Correction (2026-12-14)

Two sections above state "No record lists the constraints of a country". That is incomplete. The survival threshold table gives a row for a nation-state: persistence loop "Tax base + governance loop", threshold "Minimum viable state budget" (`docs/theory/02_5_entity_interaction.md:87`). The records give no observable for it and no material or energy constraint for a country.

### Descriptive check: how stable are the bounds? (2026-12-14)

Reason: I told the owner that material and energy bounds "change slowly, so they can be forecast far ahead". I had no evidence for that. This check measures it on the long country series. It is a description of the data, and it tests no claim of the theory.

Method: for each start year (every 5 years from 1816), take the states present at both the start year and the later year, and compute the Spearman rank correlation of the quantity between the two years. At least 15 states per pair.

| Quantity | After 25 years | After 50 years | After 100 years |
|---|---|---|---|
| Population (`tpop`) | 0.98 (lowest 0.95) | 0.93 (lowest 0.86) | 0.86 (lowest 0.69) |
| Primary energy consumption (`pec`) | 0.93 (lowest 0.83) | 0.82 (lowest 0.58) | 0.67 (lowest 0.41) |
| Iron and steel production (`irst`) | 0.86 (lowest 0.82) | 0.64 (lowest 0.53) | 0.45 (one start year only) |

Values are the median over start years. Median number of states per pair: 22 to 44.

What it shows: the order of countries by energy use holds well for 25 years and weakens by 100 years. Steel order weakens faster. Population order is the most stable.

Limits:

- Only states that exist at both dates are counted, so states that ended are left out. That raises the correlations.
- The quantities are totals. A large country stays large, so part of the stability is size.
- A rank correlation says nothing about the level of a bound or about when a bound stops an entity.

### Check of the remaining series (2026-12-14, by direct query)

Measured for the United States through the World Bank data interface. Other countries can have fewer years.

| Series | Indicator code | Years with data |
|---|---|---|
| Gross fixed capital formation, share of output | `NE.GDI.FTOT.ZS` | 1970 to 2024 |
| Research and development spending, share of output | `GB.XPD.RSDV.GD.ZS` | 1996 to 2023 |
| Energy intensity of primary energy | `EG.EGY.PRIM.PP.KD` | 2000 to 2022 |
| Energy use per person | `EG.USE.PCAP.KG.OE` | 1990 to 2024 |
| Individuals using the Internet, share of population | `IT.NET.USER.ZS` | 1990 to 2024 |

This corrects the table above: I wrote "1960 onward" for capital formation and research spending and "1990 onward" for energy intensity. The measured starts are 1970, 1996 and 2000.

Company filings: the public data interface of the US Securities and Exchange Commission answered a query for one firm's research and development expense (HTTP 200). I did not read the values.

Still unchecked: the year range of the economic complexity index, and CDP energy disclosures.

Consequence: the measures for "create" and "convert" reach back 25 to 55 years. Only material, energy and population reach back 200 years. A backtest of the conversion ability over a long horizon needs a different measure or a shorter horizon.

### Defaults applied while two questions wait for the owner

- "Translate": both readings (move goods, move information between forms) stay in the table until the owner picks one.
- Several readings per physics quantity: the tables keep every reading and choose none, as first stated at the top of this note.

### Last two series (2026-12-14, by web search)

| Series | Result | Source |
|---|---|---|
| Economic complexity index | A ranking series from the Observatory of Economic Complexity, republished by Our World in Data, covers 1964 to 2016. The Harvard Atlas offers bulk downloads; I found no page that states its year range. The two sources give different figures | [Our World in Data](https://ourworldindata.org/grapher/economic-complexity-rankings), [Atlas downloads](https://atlas.hks.harvard.edu/data-downloads/) |
| CDP company energy disclosures | Not free. Company data needs a paid data license. Only data for cities, states and regions is open | [cdp.net](https://cdp.net/en/data-licenses) |

Consequence: for a company, energy use has no free public series in this list. The annual reports remain the free source, and they report energy cost in few cases.

## Graph design for bounds and beliefs (2026-12-17, draft for the owner to choose)

Owner's words: "what is the graph network or graph system that we can use to describe this and how that would work with our representational thin. we have some recent chats/conversations thinking abou tthings related to things that have force as well lik e'gods' becau ethey cause change becuase people believen them etc... things like th."

My reading: which graph structure can hold entities, physical bounds and beliefs, where a thing that people believe in exerts force.

Proposal (my synthesis, untested): a directed hypergraph with typed links that change over time.

| Part | Content | Record |
|---|---|---|
| Base structure | One link can join many events | The cause-plex is a hypergraph, `docs/theory/00b_event_layer.md:81` |
| Node state | A vector, because a plain graph loses state, coupling type and scale | `docs/research/predictive_representation_dynamics.md`, section 6. That section prefers regions in an embedding space. The hybrid is my proposal |
| Belief node | A religion, nation, market or company, carried by people, texts and shared ideas | `docs/theory/02_meta_entities.md`, sections 2.1 to 2.4 |
| Force of a belief node | Shared beliefs add up: `V̂_collective = Σ w_j V̂_j`. People act on that field | `docs/theory/belief_field.md`, "Collective Belief Fields" |
| Loop | Actions renew the belief | `docs/theory/02_5_entity_interaction.md:58` |

Two distinctions, both mine:

- Content and effect are separate claims. What a belief says can be false while its effect on people is real.
- Removal test: without believers, texts and practices, the force of a belief node goes to zero. The force of gravity does not.

Existing code: `engine/` stores typed, directed relations with evidence, and assertions with valid dates. It has no group links, no belief node type and no force calculation.

### Candidate belief measures (by web search; no file downloaded)

| Series | Coverage | Limit | Source |
|---|---|---|---|
| World Religion Data v1.1 | Followers of each religion per state, every five years, 1945 to 2010 | Missing cases are imputed. Counts followers, not strength of belief | [Correlates of War](https://correlatesofwar.org/?p=316) |
| World Values Survey | Seven waves, 1981 to 2022; 66 countries and territories in wave 7 | Free for non-profit use. Confidence in government: variable not confirmed | [WVS](https://www.worldvaluessurvey.org/WVSEVStrend.jsp) |
| Business confidence | United States from 1950; Denmark and Ireland 1985; Turkey 1991; Brazil 1995 | Start dates come from a mirror, not from the OECD | [Economy.com](https://www.economy.com/united-states/business-confidence) |

World Religion Data comes from the same project as the long country series above, so joining them by state and year should be direct. I have not tested the join.

Proposed test, not started: does a belief measure improve a forecast over the physical series alone?

### Join test of the religion data with the long country series (2026-12-17, measured)

I downloaded `WRP_national.csv` and the abridged country series (version 7) from correlatesofwar.org and joined them by state code and year.

| Measure | Result |
|---|---|
| Religion file | 1,995 rows, 84 columns, 200 states, 14 years from 1945 to 2010 |
| Rows that match a row in the country series | 1,979 of 1,995 (99.2%) |
| Rows with no match | 16. The first eight are in 1950 to 1980, for example state 51 in 1960 and state 600 in 1955. I did not check the cause |

Consequence: one table can hold followers of each religion beside energy, steel and population, per state, at 14 dates. This is a load check. It tests no claim of the theory.

### The 16 unmatched rows, and how stable the religion shares are (2026-12-17, measured)

Unmatched rows: 13 of the 16 fall one or two years before the first year of that state in the country series (for example Jamaica 1960, first year 1962; Kuwait 1960, first year 1961). The other 3 (Morocco 1955, Tunisia 1955, Japan 1950) fall inside the span of the state. I did not check why the country series omits those years.

Stability, same method as "Descriptive check: how stable are the bounds?" above: Spearman rank correlation across states between a start year and a later year, median over start years.

| Share of population | 25 years | 50 years | 65 years (one start year) |
|---|---|---|---|
| Christian | 0.93 | 0.83 | 0.56 |
| Muslim | 0.94 | 0.89 | 0.81 |
| Buddhist | 0.74 | 0.74 | 0.56 |
| Hindu | 0.77 | 0.69 | 0.57 |
| Not religious | 0.72 | 0.53 | 0.61 |

Start years: 9 at 25 years, 4 at 50 years, 1 at 65 years. States present at both dates: 63 or 64 at the smallest.

The largest religious group of a state is the same group after 25 years in 957 of 1,039 pairs (92%), after 50 years in 293 of 324 (90%), and after 65 years in 59 of 63 (94%).

For comparison, the bounds at 25 and 50 years: population 0.98 and 0.93, primary energy 0.93 and 0.82, iron and steel 0.86 and 0.64.

Limits:

- The periods differ. The bounds run from 1816, the religion data from 1945.
- The bounds are totals and the religion values are shares, so the two rows of numbers do not measure the same kind of thing.
- The religion file imputes missing cases, which can make a series look more stable than it is.
- Only states present at both dates count.
- Buddhist and Hindu shares are zero in most states, so many ranks are tied.
- The file counts followers. It does not measure strength of belief or the effect of a belief on action.

What this shows: over 25 to 50 years, which states are mostly Christian or mostly Muslim changes about as slowly as which states use the most energy. It tests no claim of the theory, and it does not show that belief predicts anything.

### First test: does religion data improve a 25-year forecast of energy use? (2026-12-17, measured, one run)

Why I ran it: I recommended this test twice and got no answer. It changes only this note.

Design, fixed before the run:

- Target: growth of primary energy use of a state over 25 years, as `log(pec[t+25] / pec[t])`.
- Test start years: 1975, 1980, 1985. Each model trains only on start years at least 25 years earlier, so no later outcome reaches the training data.
- Model A: the mean growth in the training data.
- Model B: physical measures at the start year (energy use, population, energy growth over the previous 10 years).
- Model C: B plus five religion shares (Christian, Muslim, Buddhist, Hindu, not religious).
- Model D: B plus region. Model E: D plus the religion shares.
- Fit: least squares with a small ridge term. Error: root mean square error on the test rows, 387 in total.

| Model | Root mean square error | Mean absolute error |
|---|---|---|
| A mean | 1.77 | 1.65 |
| B physical | 1.30 | 1.10 |
| C physical and religion | 3.41 | 1.53 |
| D physical and region | 1.49 | 1.25 |
| E physical, region and religion | 2.12 | 1.47 |

Resampling states 4,000 times: C minus B is 0.40 to 3.60 (95% range), and E minus D is 0.18 to 1.14. Both ranges are above zero, so the religion shares made this forecast worse. B minus A is -0.59 to -0.34, so the physical measures made it better.

Result: negative. Follower shares did not improve this forecast. They made it worse.

Limits, which decide how much this result means:

- All models are poor. The spread of the target in the test rows is 0.70, and the best error is 1.30. Energy growth from 1945 to 1970 was much higher than from 1975 to 2010, so a model trained on the first period overshoots the second.
- The training data has 92 to 220 rows, mostly states that existed by 1960. Many test states are newer and have religion mixes the training data never held, so the model extrapolates. This explains the large errors of C.
- The file counts followers. The theory speaks of a belief field and of a gap between belief and the actual potential (`docs/theory/belief_field.md`). Follower shares measure neither.
- One target (energy), one horizon (25 years), one run. I changed nothing after I saw the result.

What this does and does not say: adding a count of followers to a linear model does not help. It says nothing about whether a measure of the belief gap would help, because this list has no such measure yet.

### Status of the energy test above (2026-12-17)

Off-target. The owner did not ask for an energy forecast: "we are looking at graph representation on all sorts of models and not trygin gto do energy use predictions." The test reduced a force model to one number that predicts another. It stays here as a record and supports no claim.

## Standard form for the representation (2026-12-17, draft for the owner to choose)

Owner's words: "We need to think about this appropriately at the high level like connected graph diagrams of emergent systems how complexity systems are written down etc. Involves diffrent domains of resources, intractoins (resourc extraction) delivery, movement, people, and their survival, and beliefs, and government structures (aggregate network). I almost thik of this as av ery huge matrix where submatrices could be grouped and aggregated (christians could be an aggregate of individuals who believe in christianity) an daverage forces go somewhere, but there may be fractionization things lik etht an interaction between them etc. I'd like this conceptually considred hierarchichally knowing that there is no perfect ontoligy. The interactions and what they do are increase or dcrease the vecoe on that (kind of even hmm sorts of reps) i don't knwo what the best way to do this would be, but we're trying to find representation. and it mighb e a multi-cube with different interaction methods that perate on different domains. in different manners (multi-graphs with mulit-edge connectors). Please help me to standardize my thought pattern into wholistic connectionism of sorts."

Proposed form (my synthesis; the standard names come from my memory of the complex systems literature and I did not check them against sources in this pass): a hierarchical multilayer network with dynamics. It has five parts.

| Part | Definition | Owner's phrase | Standard name | Record in this repo |
|---|---|---|---|---|
| 1. Nodes with state | Each entity `i` has a state vector `x_i` (resources, people, beliefs, position) | "the vecoe" | State vector | `X`, `docs/theory/01_generalized_mechanics.md` |
| 2. Layers | One matrix of links per interaction type: `A[i, j, layer]`. Each link has a direction, a strength and a sign | "multi-cube", "multi-graphs" | Multilayer network, adjacency tensor | Coupling tensor `T^i_j`, `01_generalized_mechanics.md:537-584` |
| 3. Group links | One link can join many nodes | "mulit-edge connectors" | Hypergraph | Cause-plex, `docs/theory/00b_event_layer.md:81` |
| 4. Grouping maps | A matrix `S[i, group]` gives the fraction of entity `i` that belongs to each group. Rows can be fractions, and groups can overlap. Aggregate link matrix: `S^T A S`. Aggregate state: the mean, and also the spread, inside each group | "submatrices could be grouped and aggregated", "fractionization" | Coarse-graining, block model, mixed membership | Meta-entities, `docs/theory/02_meta_entities.md`; mean field `V(X)`, `01_generalized_mechanics.md:609-615` |
| 5. Update rule and survival | `dx_i/dt = f(x_i) + sum over layers and j of A[i, j, layer] * g_layer(x_i, x_j)`. An entity persists while its inflow of causal power stays above its threshold | "increase or dcrease", "survival" | Networked dynamical system, stocks and flows | Survival threshold `P_min`, `docs/theory/02_5_entity_interaction.md:74-89` |

How "no perfect ontology" enters: the base (parts 1 to 3) is fixed, and part 4 is plural. Each grouping map `S` is one view (by religion, by state, by firm, by class). No view is the true one. The records say the same of domains: "There is no privileged decomposition of S into economic, psychological, physical" (`01_generalized_mechanics.md:582`). A group counts as an entity when its macro description carries more causal information than its members do (`02_meta_entities.md:74`).

Candidate layers, from the owner's list: extraction (environment to entity), delivery and movement (goods, people), exchange (money), information and belief, authority (government), kinship and reproduction.

What the aggregate keeps and loses: the mean force of a group is the "average force". The spread inside the group is what the mean drops. A large spread is the sign that the group should be split, and this is where fractionalization shows.

Open points:

- Which layers, and which measure for the strength of each link.
- Whether a belief is part of a node's state, a node of its own, or both.
- No part of this form has been tested.

### Geography, information links and a movie (2026-12-17, owner's idea, not built)

Owner's words: "How should we think about this? we could make a big movie on it. THere are geographic constraints but coupling via information (internet/phone/sattelite etc) and things like that. and they change how things process and flow etc."

How this fits the standard form above (my synthesis):

- Geography is a property of the layers that move matter: extraction, delivery, movement of people. In those layers the strength of a link falls with distance and with terrain.
- Information layers (internet, phone, satellite) have links that depend little on distance.
- Technology changes the link matrix of a layer over time, so `A[i, j, layer]` becomes `A[i, j, layer, t]`. A new technology can add a layer.
- A movie is this model shown over time: nodes on a map, one layer shown at a time, and the links that change. Nothing is built, and the owner has not asked for a build.

### Sources for the standard names (2026-12-17, by web search; abstracts only, full texts not read)

| Part of the form | Source | What the source confirms |
|---|---|---|
| 2. Layers as a tensor | De Domenico and others, "Mathematical Formulation of Multilayer Networks", Physical Review X 3, 041022 (2013), [arXiv:1307.4977](https://arxiv.org/abs/1307.4977) | A matrix is not enough for networks with several link types or with time. The paper builds a tensor form that covers both |
| 3. Group links | Battiston and others, "Networks beyond pairwise interactions: structure and dynamics", Physics Reports 874 (2020), [arXiv:2006.01764](https://arxiv.org/abs/2006.01764) | Many interactions join three or more nodes. The review covers hypergraphs and the dynamics on them (diffusion, spreading, social dynamics) |
| 4. Fractional membership | Airoldi, Blei, Fienberg and Xing, "Mixed Membership Stochastic Blockmodels", Journal of Machine Learning Research 9 (2008), [jmlr.org](https://www.jmlr.org/papers/v9/airoldi08a.html) | Each node has a vector of membership fractions over groups, so a node can belong to several groups |

Still unchecked: the aggregate link formula `S^T A S`, the name "networked dynamical system" for the update rule, and the stocks and flows tradition. No source here combines all five parts with a survival condition. That combination is my synthesis.

### Numeric check of the grouping formula (2026-12-17, toy example, not data)

Setup: 6 nodes with random link strengths, 2 groups of 3, and a linear update rule (`dx/dt = A x`).

| Claim | Result |
|---|---|
| With whole memberships, `S^T A S` equals the sum of the links between each pair of groups | True |
| With fractional memberships (one node 0.7 in one group and 0.3 in the other), the total link weight is kept | True |
| When all members of a group have the same state, the group means predict the total force on each group exactly | True, error 0 |
| When members differ, the prediction from the means has an error that grows with the spread | Spread 0.05: median error 1%. Spread 0.2: 4%. Spread 0.5: 9%, and 27% at the 95th percentile (2,000 random draws each) |

Meaning: the aggregate is exact only when the members of a group are alike. The spread inside a group measures how much the group node misleads, which supports keeping the spread as part of the state of the aggregate.

Limits: a linear rule, random links, 6 nodes. My first run of this check used a wrong normalization, and I corrected it before I recorded these numbers. It shows a property of the arithmetic. It tests no claim about real systems.

### Working default for the layers, and a diagram (2026-12-17)

Default applied while the layer question waits for the owner: extraction, delivery and movement, money, information and belief, authority, kinship. The owner can add, remove or split any of them.

Diagram of the form (syntax checked with a Mermaid validator). Solid arrows are interaction layers. Dotted arrows are memberships from a grouping map.

```mermaid
flowchart TB
  subgraph BASE["Base: entities with state vectors"]
    P1["Person 1"]
    P2["Person 2"]
    P3["Person 3"]
    L["Land and resources"]
  end
  subgraph VIEWS["Grouping maps: many views of the same base"]
    R["Religion (fractions of persons)"]
    S["State"]
    C["Company"]
  end
  L -- "extraction" --> P1
  P1 -- "delivery and movement" --> P2
  P2 -- "money" --> P3
  P1 -- "information and belief" --> P3
  P1 -. "0.7 member" .-> R
  P2 -. "1.0 member" .-> R
  P2 -. "member" .-> S
  P3 -. "member" .-> S
  P3 -. "member" .-> C
  S -- "authority" --> C
  R -- "mean force and spread" --> S
```

The diagram is an illustration with invented nodes. It shows the structure and no data. Kinship and group links are not drawn.

### Source for the update rule (2026-12-17, first two pages of the paper read)

Barzel and Barabási, "Universality in network dynamics", Nature Physics 9, 673 to 681 (2013), [author copy](https://www.barabasi.com/media/pub_imports/files/432.pdf). Equation 1 of the paper:

`dx_i/dt = W(x_i) + sum over j of A_ij * Q(x_i, x_j)`

The paper calls the first term the "self-dynamics" of a node ("influx, degradation or reproduction") and says the second term "captures the interactions of i with its neighbours". It calls the form "a rather general deterministic description of systems governed by pairwise interactions". The same form covers the spread of an infection or an idea, chemical reactions, populations at sites, and gene regulation, with a different `W` and `Q` for each.

This matches part 5 of the form above for one layer and one number per node. Three extensions are mine and have no source here: several layers in one equation, a vector state per node, and a survival condition.

The paper also measures how far a change at one node spreads: for some rules a change crosses the network with no loss, and for others it decays with distance. For this project that is a candidate way to ask how far a change in one entity reaches. I have not applied it.

### Summary of the network dynamics paper (2026-12-21, all nine pages of the main text read; supplement not read)

Barzel and Barabási, "Universality in network dynamics", Nature Physics 9, 673 to 681 (2013). The owner asked for this summary.

Method: write the system as equation 1 above, let it settle, change one node a little, and measure how every other node responds.

| Measure | Meaning | Two classes in the paper |
|---|---|---|
| Stability | How much a node responds when its neighbors change | "Uniform" (the same for all nodes) or "heterogeneous" (nodes with more links are more stable) |
| Impact | How much a node changes its neighbors | Uniform, or it scales with the number of links |
| Propagation | How far a change travels | "Conservative" (no loss with distance) or "dissipative" (decay with distance) |
| Cascade size | How many nodes change in total | Set by impact and propagation together |

Main result: the class of a system depends only on the leading terms of its interaction rule. It does not depend on the shape of the network or on the fine details of the rule.

Evidence in the paper: simulations of four models (chemical reactions, populations at sites, gene regulation, epidemic spread); email data from a network of 2,668 users; yeast data with 55 perturbed genes and 6,222 measured genes, where the class was found from response data with no map of the links.

Limits the authors state: "further work is needed to generalize our approach to non-stationary phenomena and to dynamical processes that cannot be cast in the form of equation (1)". They name threshold models as not covered.

For this project (my reading): the paper offers a way to classify one interaction layer by measurement when its rule is unknown. It has one layer, one number per node, pairwise links only and no survival condition, and it assumes a steady state, which a country does not have. Nothing here has been applied.

## Research on high-level concepts found in learned latent spaces (2026-12-23)

Owner's words, verbatim: "what is the research abou tth ehigh level concepts that get determined/found in latent space research. can you find/addtress/consoidate all of these because they are related"

My reading: gather the research on high-level concepts that appear inside learned models, state what the lines have in common, and tie them to the five-part form above.

Basis: for each paper marked "checked" I confirmed the title, authors and venue by search on 2026-12-23 and read the abstract or a search excerpt. I did not read the full text of any of them in this session. The one-line descriptions come from those abstracts and from my prior knowledge. Entries marked "repo" are already cited on a page in this repo. Entries marked "not checked" come from memory only.

### The eight lines of research

| Line | Claim in one sentence | Sources |
|---|---|---|
| 1. Concepts as directions | A concept is a direction in the activation space of a model, and adding that direction changes the output in the matching way. | Kim et al., TCAV, ICML 2018 (checked). Park, Choe, Veitch, "The Linear Representation Hypothesis and the Geometry of Large Language Models", arXiv:2311.03658 (checked). Park et al., "The Geometry of Categorical and Hierarchical Concepts in Large Language Models", arXiv:2406.01506 (checked) |
| 2. Superposition and sparse dictionaries | A model holds more concepts than it has dimensions by overlapping them, and a sparse dictionary can separate them again. | Elhage et al., "Toy Models of Superposition", 2022. Bricken et al., "Towards Monosemanticity", 2023. Templeton et al., "Scaling Monosemanticity", 2024 (titles checked) |
| 3. World state that appears without labels | A model trained only to predict the next item holds the state of the world that produced the items. | Li et al., "Emergent World Representations", arXiv:2210.13382 (checked). Gurnee and Tegmark, "Language Models Represent Space and Time", arXiv:2310.02207 (checked). McGrath et al., "Acquisition of chess knowledge in AlphaZero", PNAS 2022 (checked) |
| 4. Agreement between different models | Different models, trained on different data types, measure distance between items in ways that become more alike as the models grow. | Huh, Cheung, Wang, Isola, "The Platonic Representation Hypothesis", ICML 2024, arXiv:2405.07987 (abstract read) |
| 5. Prediction in latent space | A model that predicts its own representation of the future, and does not predict raw data, is pushed to keep the predictable structure and drop the rest. | LeCun, "A Path Towards Autonomous Machine Intelligence", 2022 (checked). Assran et al., V-JEPA 2, arXiv:2506.09985 (title checked) |
| 6. Discovery of physical variables | A network with a narrow middle layer, trained on measurements, recovers variables that physicists already use, and can count how many variables a system has. | Iten et al., "Discovering physical concepts with neural networks", Phys. Rev. Lett. 124, 010508 (2020) (checked). Chen et al., "Automated discovery of fundamental variables hidden in experimental data", Nat. Comput. Sci. 2, 433 (2022) (checked). SINDy, Lagrangian and Hamiltonian networks (repo: `causal_representation_learning_connection.md`) |
| 7. Limits on uniqueness | Without added assumptions or interventions, data alone does not fix one set of variables. | Locatello et al. 2019 and Ahuja et al. 2023 (repo: `docs/research/meta-representational-systems.md:96`). Schölkopf et al., "Toward Causal Representation Learning", 2021 (repo) |
| 8. Coarse variables that keep causal power | A high-level variable is valid when interventions on it agree with interventions on the detail below it, and it can carry more causal information than the detail. | Rubenstein et al. 2017 (repo: `meta-representational-systems.md`). Geiger et al., "Causal Abstraction: A Theoretical Foundation for Mechanistic Interpretability" (title checked). Hoel et al. 2013 and Wilson 1971 (repo: `docs/theory/00_prelude.md:264`). Zhang et al., "Neural Information Squeezer for Causal Emergence", Entropy 25(1), 26 (checked) |

Not checked: Wentworth's "natural abstraction hypothesis" (web essays, not a journal paper) states line 4 as a claim about the world and not about models.

### What the lines have in common

All eight ask the same three questions about a system with much detail:

1. Which coarse variables exist? Lines 1, 2, 3 and 6 find them in a trained model.
2. Are they unique? Line 4 gives evidence that they converge. Line 7 proves that they are not unique without assumptions. The two do not conflict: line 4 measures distances between items, and line 7 concerns the choice of axes.
3. Do they keep predictive and causal power? Lines 5 and 8 give the tests.

### Where the repo already has this

- Lines 6, 7 and 8 are covered: `docs/research/meta-representational-systems.md` ("Learning better representations"), `docs/research/scratch-pad/causal_representation_learning_connection.md`, `docs/research/representation_derivation_problem.md`, `docs/research/scratch-pad/brainstorms/HANDOFF_epimechanics_ml_bridge.md` (sections 3.5 and 6), and the criterion `EI(macro) > EI(micro)` in `docs/research/predictive_representation_dynamics.md`.
- Line 4 has one table row (`docs/research/scratch-pad/VALIDATION_WORKFLOW_DESIGN.md:61`).
- Lines 1, 2, 3 and 5 are on no page. A search of `docs` on 2026-12-23 found no hit for "sparse autoencoder", "monosemantic", "linear representation", "Othello" or "concept activation", and "JEPA" only in this note.

### Relation to the five-part form (my reading, not tested)

| Research line | Part of the form | Relation |
|---|---|---|
| 1. Concepts as directions | Part 4, grouping maps | One column of `S[i, group]` is a direction in the space of node states. "Christians" as a group is a concept direction in this sense. |
| 2. Superposition | Part 4, fractional and overlapping membership | More groups than dimensions, with overlap, is the same structure as overlapping rows of `S`. |
| 4 and 7. Agreement and its limits | "No perfect ontology" | Line 7 supports the statement: many grouping maps fit the same data. Line 4 suggests that the relations between items can still agree across maps. |
| 5. Prediction in latent space | Parts 4 and 5 together | A method to learn the grouping map and the update rule at the same time, from data. |
| 8. Causal abstraction | Check on `S^T A S` | The numeric check above (aggregate dynamics against detailed dynamics) is a small instance of this test. |
| 3 and 6. Emergent state and physical variables | Part 1, node state vectors | Evidence that a predictor recovers state variables it was not given. All of that evidence is on games, maps and small physical systems. |

Limits: no source above treats countries, companies or belief groups. The step from "a model of board games holds the board" to "a model of society holds its groups" is not shown in any paper I found. The mapping table is my synthesis.

## Emergent substrates: how composition in levels supports new kinds of entity (2026-12-23)

Owner's words, verbatim: "looks gneearlly good. we need ot looka tt it for emergent substrata. how hierarchcihal composition enables greater variety of things (like life, society which enables 'ideas' an dother entities to exist in supporte frameworks) trying to ground from pphysics all the way up. this all needs to explored/examined on what we might do"

My reading: extend the survey above from "which coarse variables exist" to "how does each level become the support for the next level, from physics to ideas", and list what we can do with that.

Basis: repo pages are cited by path. For the papers marked "checked" I confirmed title, authors and venue by search on 2026-12-23 and read an abstract or a secondary summary. I read no full text. "Not checked" means from memory only.

### What the repo already says

- The ladder exists as a research program with its status stated: `docs/theory/cross_level_tracing.md` ("a conjecture with one confirmed case, a partial proof, and zero demonstrations at higher levels"). Its status table: physics to chemistry established; chemistry to biology partial; biology to psychology correlates only; psychology to institutions unsolved.
- What survives a change of level: the shape of the potential, the coupling structure and the thermodynamic identities. What does not survive: the variational principle, Noether conservation and time reversal (same page, "What the Lagrangian is and is not across scales").
- Chemistry to life: `docs/theory/01c_thermodynamic_emergence_of_life.md` (autocatalytic closure as a phase transition; heredity as "encoding coupling structure in a transmissible substrate").
- Society and ideas: `docs/theory/02_meta_entities.md`, sections 2.1 to 2.4. A meta-entity lives on three substrates (physical, informational, mimetic). "information and mimetic patterns require physical instantiation to exist and act", but the physical substrate "is not determinative".
- The same function on different parts ("multiple realizability"): `cross_level_tracing.md`.
- Survival threshold `P_min` per entity type: `docs/theory/02_5_entity_interaction.md:74-89`.

The repo has no single table that lists, for each level, what it adds and what the next level needs from it.

### Six published explanations of why composition gives more variety

| Explanation | Claim in one sentence | Sources |
|---|---|---|
| A. Stable parts | Large structures are reachable only through stable intermediate parts, so complex systems are built in levels. | Simon 1962 (repo: `cross_level_tracing.md`, `02_meta_entities.md` 1.2) |
| B. Growth of combinations | Each new stable part can combine with all earlier parts, so the number of possible things grows faster than the number of parts. | Kauffman and Roli 2024, adjacent possible (repo: `01c`, line 145). Assembly theory, Cronin and Walker 2023, with the criticism recorded in the repo (`01_generalized_mechanics.md:319`) |
| C. New rules at each level | A large assembly has properties and laws that its parts alone do not show. | Anderson, "More is different", Science 1972 (not checked) |
| D. A new store of information at each transition | Each major transition in evolution adds a new way to store and copy information and a new unit that reproduces. | Szathmáry, "Toward major evolutionary transitions theory 2.0", PNAS 112, 10104 (2015) (abstract checked). West et al., same issue (title checked) |
| E. Symbols as constraints | A symbol is a slow, stable record that controls fast dynamics, and a system that reads and rebuilds its own records can evolve without limit. | Pattee, "The physics of symbols: bridging the epistemic cut", 2001 (secondary summaries only) |
| F. Closure of a level | A level is real in a strict sense when its own past predicts its own future with no need for the detail below, and members that act on aggregate quantities give the level causal effect. | Rosas et al., "Software in the natural world", arXiv:2402.09090 (summary checked). Flack, "Coarse-graining as a downward causation mechanism", Phil. Trans. R. Soc. A, 2017 (summary checked). Krakauer et al., "The information theory of individuality", Theory in Biosciences 139, 2020 (summary checked). Hoel 2013 (repo) |

Explanation F states in formal terms the owner's point about gods: Flack's mechanism is that members adjust behavior to their estimate of an aggregate quantity. In the theory's terms that estimate is the belief field `V̂` (`docs/theory/belief_field.md`).

### Candidate ladder (my synthesis, not tested)

Each row gives what the level adds, taken from the repo page named. The column "new store" applies explanation D.

| Step | New stable unit | New store of information and how it is copied | New kinds of entity that become possible | Repo page and status |
|---|---|---|---|---|
| Physics to chemistry | Atoms and bonds | Molecular structure. It is not copied | Molecules, materials | `cross_level_tracing.md`: established |
| Chemistry to life | Autocatalytic set inside a boundary | Genome, copied by reproduction | Cells, organisms, lineages | `01c`: partial |
| Life to minds | Nervous system | Learned belief field of one organism. It ends with the organism | Individual agents that predict | `belief_field.md`; `cross_level_tracing.md`: correlates only |
| Minds to society | Group with shared signals | Mimetic substrate, copied by imitation and teaching | Customs, languages, roles | `02_meta_entities.md` 2.3: unsolved |
| Society to institutions | Group with records | Informational substrate (texts, law, accounts), copied by writing | States, companies, markets, religions with a canon, science | `02_meta_entities.md` 2.2 and section 3: unsolved |
| Institutions to machine models | Trained model | Model weights, copied exactly | Not settled | `02_meta_entities.md` 5.2 asks the question |

Three regularities in this table (my reading):

1. Each step adds a store of information that lasts longer than its carriers, and from life upward a way to copy it. Ideas need the two stores in rows 4 and 5.
2. Support runs downward. An idea needs minds, minds need bodies, bodies need energy and matter. This is the "supported framework" in the owner's words, and `P_min` is the quantity that states it.
3. Control runs upward and downward. The lower level does not fix which higher entity it carries (`02_meta_entities.md` 2.1), and the higher entity changes how the lower units act (explanation F).

### Relation to the five-part form (my reading)

The form has one grouping step (`S[i, group]`). A ladder needs grouping maps in a sequence, `S1`, `S2`, and so on, where the groups of one map are the nodes of the next. Two things are then missing from the form:

- a support link: an entity at level `n` stays alive only while its units at level `n-1` keep their throughput above `P_min`;
- a closure check per level (explanation F), to decide if a group is an entity or only a label.

### What we might do (options, none started)

| Option | What it is | Cost | Reply word |
|---|---|---|---|
| 1. Support map for one entity | Take one meta-entity that the theory already treats (a religion, `02_meta_entities.md` 3.1) and write its full support chain: each lower level it needs, the store at each level, and the removal test at each level | About 1 hour, paper only | "support" |
| 2. Stacked grouping in the form | Add levels and the support link to the five-part form, with a toy check of two stacked maps | About 1 hour | "stack" |
| 3. Closure check on a toy | Build a small simulated system with two levels and measure if the upper level predicts itself (Rosas's test), to learn what the check needs as data | About 2 hours | "closure" |
| 4. Read the six sources in full | Full-text read of Rosas, Flack, Krakauer, Szathmáry, Pattee and Anderson, with a summary of each as for the network dynamics paper | About 2 hours | "read" |

My recommendation: option 1 first, because it uses pages the theory already has and shows at once where the ladder has no content.

Limits: the ladder table and the three regularities are my synthesis. No source I found derives one level from the level below, except physics to chemistry. Explanations C and E rest on memory or on secondary summaries.

## Assembly theory and the ladder (2026-12-23)

Owner's words, verbatim: "how does this work with assembly theory?"

Basis: only what the theory pages in this repo say about assembly theory. I read no assembly theory paper in this session.

What the pages say:

- Assembly index is the minimum number of joining steps to build an object from basic parts. Copy number is how many instances exist (`docs/theory/01_generalized_mechanics.md:302-319`).
- The index is a construction measure and generalized mass is a maintenance measure. The page predicts that the two rise together and gives the index as a lower bound on mass (same lines; also `docs/theory/01_5_causors.md:348-353`).
- A "social assembly index" and a "mimetic assembly index" are defined in words, with no method of measurement (`01_generalized_mechanics.md`, same section).
- Three steps in index are predicted: abiotic, autocatalytic, living (`docs/theory/01c_thermodynamic_emergence_of_life.md:322-328`).
- The criticism that the index is equivalent to a compression measure is recorded, and the pages use the index as a measurement only (`01_generalized_mechanics.md:319`).

Relation to the ladder above (my reading, not tested):

| Ladder element | What assembly theory adds |
|---|---|
| Explanation B, growth of combinations | A number for it: built parts are reused, so each level starts from the finished objects of the level below |
| Explanation D, new store of information | Many copies of an object with a high index need a store that holds the build path. Copy number is the sign of such a store |
| Threshold between levels | A measured step exists only for chemistry to life. The higher steps have a definition and no measure |
| Explanation F, closure of a level | Nothing. The index measures how a thing was built. It does not test whether the thing acts as one unit |

So the two measures answer different questions: the index gives the depth of the build history, and the closure check gives whether the result predicts itself. A level in the ladder needs both.

## Support chain for one meta-entity: a major world religion (2026-12-23)

Why this section exists: I offered four options for work on the ladder and recommended this one. The owner had not answered. I did it because it is paper work on pages the theory already has, and it changes nothing else. It is a draft for the owner to accept, change or drop.

Basis: `docs/theory/02_meta_entities.md` section 3.1 and sections 2.1 to 2.4; `docs/theory/02_5_entity_interaction.md:66-89`; `docs/theory/belief_field.md:324-336`. Where a cell says "no page", I found no statement in `docs/theory` and I added none.

### The chain, read from the top down

| Level | What the religion has at this level (repo page) | What it needs from the level below | Removal test: what stops if this level is removed | Does the page give a measure? |
|---|---|---|---|---|
| Idea level (mimetic) | "narratives, rituals, emotional resonances, moral intuitions, and cosmological frameworks that spread through participation and imitation" (3.1) | Minds that can imitate and teach | Transmission to new members. `P_min` analogue: "Minimum viable mimetic network" (`02_5`, table) | Name only. No number |
| Record level (informational) | "textual canons", "legal codes", "governance structures", curricula "with enough precision to regenerate it after disruption" (3.1) | People who read, copy and enforce the records, and a material carrier | The ability to rebuild after a break. Per 2.2, records give "persistence across physical turnover" | No |
| People and places (physical) | "practitioners", "worship spaces, educational institutions, hospitals, and media organizations", and "generational transfer" (3.1) | Living bodies and built structures | Everything above: "information and mimetic patterns require physical instantiation to exist and act" (2.1) | Count of practitioners is implied. No page states it as the measure |
| Individual minds | One belief field `V̂` per person; the group field is `V̂_collective = Σ w_j V̂_j` (`belief_field.md:328`) | A working nervous system | The collective field. With no `V̂_j`, the sum is empty | The weights `w_j` are defined. No page says how to measure them |
| Bodies | No page treats the bodies of practitioners as a level of the religion | Energy and matter intake. `P_min` analogue for an organism: "Resting energy expenditure" (`02_5`, table) | The minds | Yes, for the organism |
| Energy and matter | No page links a religion to its energy and matter budget | none | The bodies and the buildings | no page |

### What the chain shows

1. The upper three rows are well described in words and have no measure. The lower rows have measures and no stated link to the religion. The gap is in the middle: no page says how much physical throughput a religion of a given size needs.
2. Support is not one line. The record level needs people, and the people level is regenerated by the idea level (teaching makes new practitioners). Section 3.1 calls this "a closed causal loop among all three substrates". So the picture is a column of support with a loop at the top.
3. The removal test separates two kinds of dependence. Remove all practitioners and keep the records: the religion can be rebuilt (2.2). Remove the records and keep the practitioners: it continues while transmission holds (2.3). Remove bodies or energy: nothing above continues. The first two are slow failures and the last is at once. This is my reading of those sections, not a statement in them.
4. The owner's point about gods fits in the fourth row. The god has effect through `V̂_collective`: believers act on it, and `belief_field.md:334` says a collective field can change the real potential "to match itself".

### What is still missing for the ladder

- A measure for the upper three rows. The pages name candidates: embodiment density, informational connectivity, mimetic reproduction rate (`02_meta_entities.md` 2.4).
- The size relation between rows: how many units at one level one unit above needs.
- A second entity for comparison. The same table for a company would use `docs/applications/companies_as_entities.md`, which has the same three substrates.

Limits: every statement in the table is a quotation or a direct reading of the page named. The four points under "What the chain shows" are my reading. No part is tested.

## Second pass on the ladder: what a level is, a second entity, and stacked grouping (2026-12-23)

Owner's words, verbatim: "probably should contineu and consider it thoughtfully"

This section corrects my first ladder, compares a second entity, and extends the five-part form to several levels with a toy check. The first three subsections are reasoning on repo pages and on the sources listed above. Nothing here is tested on real systems.

### Four corrections to my first ladder

1. **The ladder is not one line.** A religion needs people, buildings and texts at the same time, and these are not levels of each other. Rosas et al. describe closed levels as a lattice ordered by coarse-graining (summary checked above), which is a partial order. This agrees with the owner's "no perfect ontology" and with the multilayer form: one entity can rest on several lower entities through different layers.
2. **Two relations were mixed.** "Part of" is one relation: a congregation is made of people. "Supported by" is a second relation: a canon of texts is not made of readers, but it stops being copied without them. The grouping map `S` carries "part of". The form has nothing yet for "supported by".
3. **A working definition of substrate (mine).** A substrate is a set of units that can hold a state that lasts, together with a way to copy that state to other units. Genome, learned belief, imitation and writing each fit this. An entity "lives on" a substrate when its pattern is held in those states. The three substrates of `docs/theory/02_meta_entities.md` 2.1 to 2.3 fit: bodies and places, records, minds that imitate.
4. **Separation of rates is the condition for a level.** Simon's point (repo: `02_meta_entities.md` 1.2) is that links inside a unit are much stronger than links between units. Pattee's point is that a symbol changes slowly relative to the dynamics it controls. Both say that a level exists where the inside settles fast and the whole changes slowly. The toy check below measures this.

### Why variety grows (my reading of explanations A, B and D together)

The number of possible entities at a level depends on three things: how many kinds of stable unit the level below supplies, how many ways they can be joined, and how much the store of the level can hold. Each new store raises the third number by a large factor: a genome holds more than a molecule's shape, a culture holds more than one mind, a written record holds more than living memory. This is a statement of the idea, with no count behind it.

### A second entity: the company

Basis: `docs/applications/companies_as_entities.md` (three substrates at lines 99 to 127) and `docs/theory/02_5_entity_interaction.md` (table of `P_min`).

| Level | Religion (from the chain above) | Company | Difference |
|---|---|---|---|
| Idea level | Narratives, rituals, moral intuitions | "Mimetic substrate": exists "only in the minds of current practitioners and in the social dynamics among them" | Same structure |
| Record level | Canon, legal codes, curricula | "contracts, codebases, process documents, org charts, legal filings" | Same structure |
| People and places | Practitioners, worship spaces | "employees, offices, servers, inventory, equipment" | Same structure |
| Stated survival quantity | "Minimum viable mimetic network" (no number) | "Fixed costs + depreciation", core loop "Revenue cycle" | The company has a measured quantity, in money |
| Stated coherence test | none on the page | `λ_min(Γ) > κ_c` for the coupling among the three substrates | The company page has a formal test. The religion page has words |

Reading: the two entities have the same three-substrate structure, and the company is the easier first case because its link to the physical level is recorded in accounts. This matches the earlier finding in this note that money is one of the interaction layers.

### Extension of the five-part form to several levels

| Addition | Content | Status |
|---|---|---|
| Stacked grouping maps | `S1[unit, group]`, `S2[group, supergroup]`, and so on. Links at level 2 are `S2^T (S1^T A S1) S2` | Formula checked below |
| Support links | A second link type, separate from membership: entity `e` needs entity `f`. Rule: `e` continues only while `f` has throughput above its own `P_min` | Stated only. Not in the toy |
| Closure score per level | How well the aggregate state at a level predicts its own later value, without the detail below | Measured below on a toy |

### Toy check of stacked levels

Setup: 24 units in 6 groups of 4; the 6 groups in 2 supergroups of 3. Each unit has one number. The rule is linear diffusion on weighted links. Link weight inside a group is `r`, between groups of one supergroup is 1, between supergroups is `1/r`. Each weight is then multiplied by a random factor `exp(h * normal)`. The reduced model at each level uses only the aggregate links. Error is the largest difference between the reduced model and the true aggregate over five times (0.03 to 3.0), divided by the starting spread. Median of 200 random cases.

Results:

- Grouping in two steps equals grouping in one step with `S1 S2`: true.
- With equal weights inside each block (`h = 0`), the reduced model is exact at both levels (error below 1e-13).

| Random factor `h` | Ratio `r` | Error at group level | Error at supergroup level |
|---|---|---|---|
| 0.5 | 1 | 0.046 | 0.051 |
| 0.5 | 3 | 0.037 | 0.034 |
| 0.5 | 10 | 0.025 | 0.009 |
| 0.5 | 30 | 0.012 | 0.003 |
| 1.0 | 1 | 0.111 | 0.136 |
| 1.0 | 3 | 0.082 | 0.060 |
| 1.0 | 10 | 0.057 | 0.022 |
| 1.0 | 30 | 0.032 | 0.008 |

What it shows: an aggregate level predicts itself better when links inside units are stronger relative to links between units, and worse when members differ more. This is correction 4 in numbers, on a toy.

Correction during the work: my first run divided the error by the final spread of the aggregate. When the system had already become uniform, that divisor was near zero and gave false errors near 1.0. I changed the divisor to the starting spread and report only those numbers.

Limits: one number per unit, one layer, a linear rule, no survival condition, no support links, and no belief. The toy says nothing about real societies.

### What remains open

- Support links have a rule in words and no check.
- No measure exists for the idea, record and people levels of a religion. The company case has one in money.
- The closure score here is prediction error of a known linear model. The published measures (Rosas, Hoel) are information measures, and I have not read their full definitions.

## Kinds of "supported by", and a toy with support links (2026-12-23)

Owner's words, verbatim: "sounds good. but the supported by has differnet valences or maneners, right?"

Answer: yes. The theory pages already give the sign of a link. They do not give the manner. The manner list below is mine.

### Sign (valence): already in the theory

- Between a part and its whole: `κ_sys = ∂ρ_ac(meta) / ∂ρ_ac(sub)`. Positive means the part's persistence adds to the whole's. Negative is "parasitic". Zero is "decoupled" (`docs/theory/02_meta_entities.md`, section 2.5).
- Between two entities: mutualistic, commensal, parasitic, competitive, predatory, and "mutualistic with lag" (`docs/theory/02_5_entity_interaction.md:130-140`).
- The sign changes with time: "the same interaction can change type depending on timescale, intensity, or state" (`02_5`, line 142), and "parasites can become organs" (`02_meta_entities.md` 2.5, with mitochondria as the example).
- Only a fraction of a part's activity supports the whole: causal efficiency `η` (same section 2.5).

### Manner: a candidate list (mine, not in the theory)

| Property of a support link | Values | Example from the religion chain above |
|---|---|---|
| What is supplied | Energy and matter; units (members); a held pattern (a store); a way to copy; protection or permission | Food to bodies; practitioners to a congregation; a canon to the tradition; teaching; a state that permits worship |
| Necessity | Required, or replaceable by a second source | Bodies are required. The two stores (minds and records) can each rebuild the other |
| Sign | Positive, zero, negative (from the theory) | See above |
| Speed of failure when removed | Fast or slow | Energy is fast. Records decay slowly |
| Direction | One way, or both ways (a loop) | People hold the idea, and the idea changes how many people remain |
| Fraction used | `η` between 0 and 1 (from the theory) | Not stated for a religion |

So a support link is a typed link with several fields. This fits the multilayer form: the "what is supplied" field is the layer.

### Toy with support links

Setup: three quantities. `B` is people, `M` is the pattern held in minds, `R` is records. `E` is the energy supply. People need energy. The pattern spreads by teaching (from `M`) and by reading (from `R`), and only among people. Records are written by minds and decay slowly. One link has a sign `k`: the effect of the idea on the number of people. All numbers are arbitrary. I wrote the rules to express the removal cases, so the toy checks that the rules are coherent. It is not evidence about religions.

| Case | Result |
|---|---|
| Steady state (`k` = +0.2) | `B` 1.21, `M` 1.05, `R` 0.96 |
| 1. Remove the records | `M` falls only to 1.03. Records are half rebuilt at time 3.2 |
| 2. Remove the pattern from minds, keep records | `M` is half rebuilt at time 1.3, by reading |
| 3. Remove both stores | `M` and `R` stay at zero. People continue |
| 4. No people for time 50, then people return | Records left 0.58. `M` half rebuilt at time 5.8 |
| 4b. No people for time 500, then people return | Records left 0.006. `M` half rebuilt at time 10.9 |
| 5. Remove energy | People below 1% at time 12.3. `M` is zero. Records still 0.38 at time 100 |
| 6. Sign of the idea-to-people link | `k` +0.2: `B` 1.21. `k` 0: `B` 1.00. `k` -0.2: `B` 0.86 |

What the toy shows:

1. Two stores that can rebuild each other give a pattern that survives the loss of one store. Loss of both is permanent, with the people still present (case 3). This is "necessity: replaceable" in numbers.
2. The speed of failure differs by link: energy removes people in time 12, and records lose half their content in time 70.
3. One signed link changes the size of the supporting level (case 6). A belief with a negative effect on its carriers still persists in the toy, at a lower level.

Limit seen in the results: in case 4b the pattern returns from records at 0.6% of their first level. A continuous quantity never reaches zero, so the toy cannot show a store that is lost for good by decay. A real model needs a threshold, such as the "Minimum viable mimetic network" of `02_5_entity_interaction.md`.

Other limits: one religion, no second entity, no geography, no layers, and rules chosen by me.

## Relationships as tensor couplers: four toy checks (2026-12-23)

Owner's words, verbatim: "Relationships are tensor couplers. etc. but yes if you want to do toys and can figure out any proper things to consider, then that would b esplendid."

My reading: a relationship between two entities is a coupling tensor, as in `docs/theory/01_generalized_mechanics.md` section 5b (`F^i = T^i_j F^j`), and a typed link with a sign is too weak. I am free to run toys and to name what they show that needs thought.

### The form

Each entity has a state with `d` components. The relationship from entity `b` to entity `a` is a `d` by `d` block `K_ab`: entry `(i, j)` says how component `j` of `b` moves component `i` of `a`. All blocks together make one large matrix. This is the owner's earlier picture: "a very huge matrix where submatrices could be grouped and aggregated".

Three consequences for the earlier parts of this note:

- The layer form `A[i, j, layer]` is the special case where every block is diagonal: each component of `b` moves only the same component of `a`. Off-diagonal entries are links across layers, for example money in one entity moving belief in the other. Section 5b says of these: "The off-diagonal terms are where the real explanatory work happens."
- The fields of a support link that I listed above (what is supplied, sign, direction) are not separate fields. They are readings of the block: which entries are not zero, their signs, and how `K_ab` compares with `K_ba`.
- Section 5b says the component labels "are a coordinate choice". So a property of a relationship is real only if it stays the same when the axes change. Check 1 tests which properties do.

Definition used below (mine): for a pair, the reciprocal part is `(K_ab + K_ba^T) / 2` and the antagonistic part is `(K_ab - K_ba^T) / 2`. The reciprocal part is what the two entities do to each other alike. The antagonistic part is where one gains and the other loses.

### Check 1: which properties of a relationship survive a change of axes

Setup: two entities, three components, random blocks. 500 random rotations of the axes, the same rotation for both entities.

| Property | Result under rotation |
|---|---|
| Sign of a single entry of `K_ab` | 48% of entries change sign |
| Size of the reciprocal part | No change (below 1e-15) |
| Size of the antagonistic part | No change (below 1e-15) |
| Eigenvalues of the reciprocal part (positive: mutual; negative: competitive) | No change (below 1e-15) |
| Eigenvalues of the whole system | No change (below 1e-14) |

Under a stretch of the axes (a change of units, not a rotation): the system eigenvalues do not change, and the sizes of the two parts change from 0.53 to 1.26.

What needs thought: "this link is positive" is a statement about one entry in one choice of axes, and half of such statements reverse under another choice. The split into reciprocal and antagonistic holds under rotation. It does not hold under a change of units, so it needs a measure of size on the state space. The theory has a candidate: the mass tensor `M_ij` (`p_i = M_ij Ẋ^j`). I have not worked this out.

### Check 2: what each pure type does to the dynamics

Setup: two entities, each decays at rate 1 alone, coupling strength 0.6 in every component.

| Type (effect on a, effect on b) | Slowest decay rate | Oscillation | Slowest mode |
|---|---|---|---|
| Mutual (+, +) | 0.40 | none | a and b move together |
| Competitive (-, -) | 0.40 | none | a and b move apart |
| Antagonistic (+, -) | 1.00 | 0.60 | out of phase |
| One-way (+, 0) | 1.00 | none | one entity only |

What needs thought: mutual and competitive coupling give the same persistence. Both make a slow mode that lasts 2.5 times longer than either entity alone. They differ in what persists: a shared level, or a difference between the two. Rivalry is a persistent structure in the same sense as alliance. The antagonistic type adds no persistence and gives cycles. This is a standard property of linear systems, and I have not checked a source for it in this session.

### Check 3: links across components give the cascade of section 5b

Setup: entity `a` is pushed in one component. Coupling between `a` and `b` is diagonal (layers only). The off-diagonal coupling inside `a` varies.

| Off-diagonal coupling inside a | Share of a's response outside the pushed component | Share of total response in b's other components |
|---|---|---|
| 0.0 | 0% | 0% |
| 0.2 | 36% | 8% |
| 0.4 | 61% | 14% |

What it shows: a model with layers and no links across layers cannot carry a shock from one domain to another. The prediction of section 5b (compartmentalized against integrated entities) needs the off-diagonal entries. The response reaches components of `b` that no link between `a` and `b` touches directly.

### Check 4: aggregation of couplers that disagree

Setup: 100 member-to-member couplers between two groups. A share of them has the opposite sign. Ratio: size of the mean coupler divided by the mean size of the couplers.

| Share of member links with opposite sign | Ratio |
|---|---|
| 0% | 0.96 |
| 25% | 0.52 |
| 50% | 0.10 |

What needs thought: two groups can have a group-level relationship near zero while every member-level relationship is strong. The mean alone hides this. This ratio is a candidate measure for the owner's "fractionization", and it belongs next to "mean plus spread" in part 4 of the form.

### Proper things to consider, in order of weight (my view)

1. **Valence must be defined without reference to axes.** The theory's `κ_sys` does this for part and whole, because it is a derivative of persistence. The interaction table of `02_5_entity_interaction.md` (mutualistic, parasitic and so on) is stated per entity and has no formula. The reciprocal and antagonistic split is one candidate formula, with the limit found in check 1.
2. **The model needs links across layers.** Check 3. The default layer list (extraction, delivery, money, information and belief, authority, kinship) should be read as axes of one coupler, not as separate networks.
3. **Aggregates need a coherence number as well as a mean.** Check 4.
4. **Persistence does not tell alliance from rivalry.** Check 2. The mode shape does.

Limits: all four checks use linear rules, random or uniform blocks, and two to three components. None uses data. The definitions of the reciprocal and antagonistic parts and of the coherence ratio are mine and are in no source I have read.

## How to evaluate this properly and simply: persistence, the Lindy effect and historical tests (2026-12-23)

Owner's words, verbatim: "please evaluate hwo to do this properly and simply. knowing that these are starting to ge tinteresting. lindy effect is interesting etc. wondering how we can post-evaluate any of htis and apply it to complex systems in different manners. historieans and tpeople like Ray dalio have very good book on all fo this too with the things that cause civs to fail"

My reading: find the simplest correct way to test the ideas above against the record of real systems, with the Lindy effect and the writers on the failure of civilizations as inputs. This section is an evaluation and a plan. I ran one small toy and no test on real data.

Basis: for each published source I read a search summary on 2026-12-23 and no full text. I have not read Dalio's book or Tainter's book.

### The simple core: measure persistence

The theory's central claims are about persistence: an entity exists while a loop is intact and repair keeps up with decay (`docs/theory/02_5_entity_interaction.md:66-72`). Persistence is also the best recorded property of historical entities, because start and end dates exist for states, firms, languages and texts. So the simplest correct test object is the lifetime, and the standard method is survival analysis: how the risk of ending changes with age and with the state of the entity.

### The Lindy effect, stated exactly

- Definition: the expected remaining life grows in proportion to the age already reached. This is equal to lifetimes with a power-law (Pareto) distribution, where the risk of ending falls as 1 / age (Eliazar, "Lindy's Law", Physica A 486, 2017; summary read).
- Its opposite case is constant risk: the expected remaining life is the same at every age.
- A caution in the literature: a Lindy pattern can appear in a population even when each member has a constant risk (arXiv:2308.09045; summary read).

What published counts say (summaries read):

| Entity | Finding | Source |
|---|---|---|
| Empires | Lifetimes fit constant risk, mean about 220 years, 41 empires | Arbesman, "The Life-Spans of Empires", 2011 |
| Empires, larger set | Constant risk, time scale about 300 years | Ciliberti, Cliodynamics, 2025 |
| Public companies | "approximately constant hazard rate", half-life about 10 years, over 25,000 firms, 1950 to 2009 | Daepp, Hamilton, West, Bettencourt, "The mortality of companies", J. R. Soc. Interface, 2015 |
| Ideas, texts, technologies | The usual domain of the Lindy claim. I found no count in this session | not checked |

So the record, as summarized, says that states and firms do not follow Lindy. An old empire is not safer than a young one.

### Toy: three causes that look alike

Expected remaining life at ages 0, 10, 30, 100 (arbitrary time units):

| Population | Remaining life |
|---|---|
| A. Every entity has the same constant risk | 30, 30, 30, 30 |
| B. Each entity has its own constant risk, and the risks differ | 31, 50, 74, 132 |
| C. Each entity's own risk falls as it ages | 38, 79, 145, 302 |

B and C both give a Lindy pattern. In B no entity becomes stronger: the fragile ones end first and the survivors are the ones that were robust from the start. In C each entity becomes stronger with age. Lifetimes alone cannot separate B from C. That needs the state of each entity over time.

### A hypothesis that joins this to the ladder (mine, not tested)

Risk shape depends on the substrate:

- An entity that must keep a body alive (people, buildings, cash) pays a maintenance cost at every moment, so its risk does not fall with age. This matches the constant risk of states and firms. The theory has the mechanism: `P_min` grows with complexity, and an entity can become "maintenance-trapped" (`02_5_entity_interaction.md`, below the `P_min` table).
- A pattern held in stores that many carriers copy (a text, a method, a belief) gains copies with age, and each copy lowers the risk of loss. This would give Lindy.
- A religion or a nation has both: an institutional body with constant risk and a pattern with falling risk. The removal cases in the support toy above show the same split (the pattern returned from records after the people were gone).

This is testable with lifetimes of two kinds of entity, and the toy above says what else the test needs: per-entity state, to separate cause B from cause C.

### What the writers on failure name, in the terms of this note

| Writer | Causes named | Term in this note or in the theory |
|---|---|---|
| Turchin | Population relative to productive capacity; elite overproduction; state fiscal health; social cohesion; political instability (repo: `docs/theory/02_meta_entities.md:217`) | Throughput against `P_min`; competitive coupling inside the authority layer; money layer; reciprocal coupling; slow decay rate |
| Dalio | A power score that is "a roughly equal average of 18 measures", with eight main ones: education, competitiveness, innovation and technology, economic output, share of world trade, military strength, financial center strength, reserve currency status. Also internal conflict, external order and wealth gaps (summary read) | A state vector per country with about 18 components. He gives no coupling between components that I found |
| Tainter | Complexity grows to solve problems, with "diminishing returns on complexity investments" (secondary summary) | The maintenance trap of `02_5_entity_interaction.md` |
| Scheffer and others, 2021 | Before three transformations of Pueblo societies, recovery from disturbances became slower ("critical slowing down") | The slowest decay rate of check 2 above |

Two readings follow. First, these writers supply state variables and causes, and the form above supplies the couplings between them, which is the part they leave in words. Second, Scheffer's measure is the bridge from the tensor toys to data: the coupling blocks cannot be observed, but the recovery time after a shock can, and it is the slowest eigenvalue.

### How to test after the fact without fooling ourselves

1. Write the measure and the pass rule before looking at outcomes.
2. Treat each writer's scheme as fitted to the past. Dalio and Turchin chose their variables knowing how the cases ended. A fair test uses cases or periods they did not use.
3. Compare against plain baselines: age alone, size alone, and "same as last period".
4. Use numbers, not a language model, for any test on past events. A model may know the outcome from its training (`docs/research/knowledge-snapshots.md`: "Asking the model to pretend it lives in the past does not demonstrate that it has forgotten the future").
5. State the sample size. 41 empires is small, and the end date of a state is a judgment.
6. For the strongest evidence, make dated predictions about outcomes that have not happened, as that page recommends.

### Three test designs, simplest first

| Design | Question | Data needed | Cost | Reply word |
|---|---|---|---|---|
| 1. Risk shape by kind of entity | Do bodies show constant risk and patterns show Lindy? | Published lifetime lists: empires, firms, and one kind of pattern (for example how long books stay in print or how long words stay in use) | About half a day. The pattern data is not yet found | "lindy" |
| 2. Recovery speed before failure | Does recovery from shocks slow before a known failure? | One long series per case, for example the country series already used in this note | About half a day per case | "recovery" |
| 3. State now, survival later | Do the state variables at one date predict survival after it, better than age and size? | Seshat (414 polities, 51 variables, 100-year steps; access for download not confirmed) or Dalio's 18 scores (published as PDF) | Several days, and the data access is not confirmed | "state" |

My recommendation: design 1 first. It tests the one new claim of this section, it needs only start and end dates, and its result is clear in both directions.

Limits: the substrate hypothesis is mine. The table of writers rests on summaries. I did not confirm that any of the data sets can be downloaded.

## Gaps and inconsistencies, and fixes to the level ladder (2026-12-23)

Owner's words, verbatim: "yes please fix the thigns missing int he laddrs etc. we're also working on identfy gap/inconsistencies, etc."

### First finding: my recent sections did not use the audits that already exist

Before this section I had not read three documents in this repo that already judge parts of what I proposed. They are untracked files and I did not write them. I searched `docs` for single terms and did not search for earlier audits of the same ideas. That was my error.

| Existing document | What it already says | Effect on my sections above |
|---|---|---|
| `docs/experiments/falsifiability_audit_2026-06-17.md` | The claim "auto-causal density predicts persistence beyond a size baseline" fails four ways: a pass relabels known results; no system has enough cases; the measures are not one quantity; and it is circular, because "the framework defines active persistence as ρ_ac > 0". It already cites the constant risk of companies (Daepp 2015) | My statement "the simplest correct test object is the lifetime" is too strong. Design 3 ("state now, survival later") is close to the claim this audit withdrew |
| `docs/research/self_application_ladder.md` and the same audit | A different ladder already exists: levels of self-application, with a claim that mechanical structure falls and computational depth rises with level. The audit found it "not cleanly falsifiable as stated", and already false under scale as the coordinate ("galaxies and crystals are large and maximally mechanical") | My ladder has the same name and a different content. From here on I call mine the **support ladder**. It makes no claim about mechanical structure by level |
| `docs/research/deep_analysis_universality_2026-07-05.md` and `docs/research/universality_gap_analysis_2026-06-10.md` | The program's target is now a "reach map" `β(domain)`. The gate is the Keystone pre-registration (K1). "The mass tensor M_ij has no operationalization at all in the research layer". M "is still defined three non-identical ways" (K4) | My plan to use the mass tensor as the measure of size for couplers rests on an object with no working definition. See fix 3 |

Sorted, for the sections I wrote today:

- **Worth keeping:** the survey of latent-space research; the six explanations of variety; the support chain for a religion and the company comparison (both only restate theory pages); the four tensor checks (they are properties of linear systems and claim nothing about the world); the rules for honest tests after the fact.
- **My error:** proposing the persistence tests without the audit; the name "ladder"; the next step on the mass tensor as if `M_ij` were defined.
- **Not sure:** the substrate hypothesis for the Lindy effect. It differs from the withdrawn claim, because it compares the shape of risk between two kinds of entity and uses no `ρ_ac`. But two of the audit's objections may apply: a pass could relabel a known result (the Lindy effect for ideas is an old claim), and the toy above shows that lifetimes alone cannot separate strengthening from selection. I now rate design 1 as a description of data, not a test of Epimechanics.

Where this work sits against the existing plan: none of it is on the critical path named there (K1 to K3). It is representation work for the owner's forecasting goal. It could later supply a non-physical domain for a `β` column (K3). I have not checked that fit.

### Inconsistencies found inside the theory pages

| Item | Where | The conflict | Kind |
|---|---|---|---|
| 1. Sign of an interaction | `01_generalized_mechanics.md` section 5b against `02_5_entity_interaction.md:130-140` | Section 5b says the component labels "are a coordinate choice". The interaction table gives each type a sign per entity with no formula. Check 1 above shows single signs reverse under a change of axes | Gap: the table needs a definition that does not depend on axes |
| 2. Mass and assembly index | `01_generalized_mechanics.md:308` and `:312` | Line 308 gives a lower bound, `M ≥ f(AI)`. Four lines later the text says "Epimechanics predicts M ∝ AI" | Inconsistency: a bound and a proportion are different claims |
| 3. Unit of `P_min` | `02_5_entity_interaction.md:80-89` against `cross_level_tracing.md` | The `P_min` table uses energy for a cell, money for a firm and a head count for a language. `cross_level_tracing.md` warns that "Forced Joule-equivalence at higher levels ... obscures rather than clarifies" | Gap: no common unit, so a support link between levels has no stated size. Same family as the existing gap G2 |
| 4. Persistence and its test | `02_5_entity_interaction.md:66-72` | An entity exists when `ρ_ac > 0` and repair is at least decay. The audit already notes this makes "ρ_ac predicts persistence" true by construction | Already recorded in the audit. Listed so that it stays visible here |
| 5. Three substrates and the levels below them | `02_meta_entities.md` 2.1 to 2.3 | The three substrates are defined for meta-entities only. The genome and one organism's learned belief are stores of the same kind and have no place in the list | Gap, not a conflict |
| 6. Status of the higher levels | `cross_level_tracing.md` status table against `applications/companies_as_entities.md:127` | The table says psychology to institutions is "Unsolved". The company page states a coherence condition `λ_min(Γ) > κ_c` as if it were established, with no derivation | Tension: the condition is a hypothesis and the page does not label it |

I changed none of these pages. Each is the owner's text.

### Fixes to the support ladder

**Fix 1: it is a graph, not a line.** Entities are nodes. Two link types: "part of" (the grouping map `S`) and "supported by" (a coupler block). An entity can have several supporters in different layers.

**Fix 2: a store can be lost for good.** I added a survival threshold of 0.05 to the two stores in the support toy.

| Time with no people | Records left | After people return |
|---|---|---|
| 50 | 0.58 | Pattern and records rebuilt in full |
| 200 | 0.13 | Rebuilt in full |
| 300 | 0 (fell below the threshold) | Pattern 0, records 0. People live on without it |
| 500 | 0 | Same |

With a threshold the toy has a point of no return. Without one, the earlier run rebuilt the pattern from 0.6% of the records, which was an artifact.

**Fix 3: the coupler split under a change of units.** With a measure of size `M` on the state space that changes together with the axes, the sizes of the reciprocal and antagonistic parts stay the same under 500 general changes of axes (largest change 2e-8). But the sizes depend on which `M` is used (1.19 and 0.80 with one `M`; 1.03 and 0.53 with the identity). So the split is well defined only after `M` is fixed. This is the existing gap K4 again, reached from a second direction: the sign of a relationship has no meaning until the mass tensor has a working definition.

**Still missing from the support ladder:**

- A size for a support link between levels (item 3 above).
- A place for the genome and for individual belief in the list of substrates (item 5).
- Any measure for the idea, record and people levels of a religion.
- A check on real cases. None is planned, because of the audit above.

## The "mass" and "energy" of a country, cohesion, and the collapse studies (2026-12-23)

Owner's words, verbatim: "I want to ask what is the 'mass of the US' of the 'mass of China' how weould we do that?  what are thet htings that awe have to consider for it, or 'energy'. a society could hav elots of energy production but no societal cohesion and fall apart etc. There are also studies that say society will collapse in like 2045 and many say we're ont rack for that. would like to know abou tthose."

Basis: the first sections of this note for the theory's definitions; search summaries read on 2026-12-23 for the published work; no full text read. I computed nothing for the US or China. The country file I used earlier is no longer in the temporary folder, and I did not download it again.

### Short answer on mass

No single number exists today. Three facts from the records:

- The theory gives four routes to mass (structural, dynamic, energetic, constructive) and says their agreement is "the framework's *aspiration*, not a current result" (top of this note, "Mass").
- Mass is a tensor: a country can be hard to move in one direction and easy in a second.
- The existing gap analysis says the mass tensor "has no operationalization at all in the research layer" (K4, cited in the section above).

So the correct question is "the mass of the US in which direction, by which route".

### The four routes applied to a country (candidates, mine)

| Route | What it measures | Candidate observable for a country | Problem |
|---|---|---|---|
| Structural | Amount of stable internal structure | Capital stock, built material in use, number of formal organizations, size of the body of law | Different units. No rule to add them |
| Dynamic | Resistance: push of known size divided by the change it causes | Change in output, policy or borders after a shock of known size | One shock gives only the ratio of coupling to mass (see below) |
| Energetic | Capacity released when the structure ends | None. The theory records none for an organization | Not usable |
| Constructive | Steps needed to build it | "number of hierarchical levels × number of formalized processes × years of accumulated policy" (theory, quoted at the top of this note) | No published count |

### What published indexes do, and what critics say (summaries read)

- The Composite Index of National Capability combines "population, urban population, troop totals, military spending, iron and steel production, and energy consumption", each as a share of the world total.
- Beckley argues that such gross measures overstate population. He "simply multiplies GDP by GDP per capita". His cases: Britain against China in the 19th century and Germany against Russia in 1914, where the gross index favors the loser.
- Kadera and Sorokin (2004) show that a share-of-world index creates false changes when the set of countries changes.
- A 2026 Carnegie Endowment paper says such single aggregates have "only mixed success when judged against the historical record" and recommends "disaggregating power into functional domains".
- Dalio's score is an average of 18 measures (section above).

These indexes measure size or power. None of them measures mass in the theory's sense, which is resistance to change. The Carnegie advice agrees with the tensor view: keep the directions apart.

### Things to consider

1. **Direction.** Report a small vector (for example economic, military, technical, demographic, cultural), not one number.
2. **Gross against net.** Beckley's point: a large population is also a large cost. In the theory's terms, part of the throughput goes to `P_min`.
3. **Mass, energy, power and cohesion are four different things.** Mass is resistance to change. Energy is capacity for change. Power is the rate. Cohesion is the coupling between the parts.
4. **High mass is not an advantage in itself.** It also resists reform. The theory calls the extreme case "maintenance-trapped".
5. **Boundary.** Firms abroad, allies, diaspora and a reserve currency extend a country past its border. The theory says the boundary is "substrate-specific".
6. **Share or absolute.** A share of the world total changes when others change.
7. **Coupling and mass are confounded.** The response to a shock is coupling times force divided by mass. One shock gives only the ratio. Two countries with the same response to an oil shock can differ in both. Separation needs a second kind of measurement, and I have not found one in the records.
8. **Units.** No common unit exists outside physics (existing gap G2).

### Energy without cohesion

The owner's case is in the theory already, in two places:

- Free energy: `F = E_total - T_org S_org`, "the part available for directed work" (top of this note, "Energy"). A society with high total energy and high internal disorder has low free energy. The proxies for the disorder term are "proposals, not established measurements".
- Coherence of a meta-entity: the company page requires the coupling among substrates to stay above a threshold (`λ_min(Γ) > κ_c`). Throughput above `P_min` is necessary and not sufficient.

The toys above show the same in small: check 4 (members with opposed links give a group coupling near zero) and the support toy (people continue after the shared pattern is lost).

So for a country the minimum description has three parts: throughput against need, cohesion, and mass by direction. Energy production is only the first.

### The collapse studies

| Study | What it says (summary read) | What it does not say |
|---|---|---|
| Meadows and others, "The Limits to Growth", 1972 (World3 model) | In the standard run, growth in industrial output and food halts and then declines in the first half of the 21st century | It is a single world model: no countries, no politics, no cohesion |
| Herrington, "Update to limits to growth", Journal of Industrial Ecology 25(3), 2021 | Observed data track two scenarios most closely. Both "indicate a halt in welfare, food, and industrial production over the next decade or so". One declines sharply and one moderately, and the data cannot yet separate them | No year is given in the summaries I read. The author warns the fit "could be nullified or even reversed with a few years' extra data points" |
| Nebel and others, "Recalibration of limits to growth", Journal of Industrial Ecology 28(1), 2024 | With newer data the model shows "the same overshoot and collapse mode in the coming decade", with peaks higher and a few years later | The paper itself notes the "ongoing debate" and earlier criticism (Lomborg and Rubin) |

On the date: I found no study that names 2045. The press reports of "collapse by 2040" refer to Herrington's paper. "Collapse" in these papers means a decline of world totals such as industrial output and food per person. It does not mean the end of states.

Not checked in this session: Turchin's 2010 forecast of a peak of political instability in the United States near 2020, and the HANDY model of Motesharrei and others (2014).

Relation to this note (my reading): World3 models the physical layers (resources, capital, food, pollution, population) and has no belief or cohesion. Turchin's variables have cohesion and elites and no resource limits. The owner's whole-system form asks for both in one model. That is the difference between this work and each of them.

### A simple way to start (proposal, not started)

For two countries, make one table with three blocks and no combined score: throughput against need per layer, a cohesion measure, and a dynamic response to one shared shock per direction. State for each cell the series and its limits. The earlier sections of this note already list the series for the first block. The cohesion block has no agreed measure, and that is the first thing to settle.

## Two-country table: United States and China, three blocks, no combined score (2026-12-23)

Why this section exists: the owner asked how to state the "mass" of the US or of China, and then wrote "resume". I had recommended a table with three separate blocks. This is that table, as a first draft. It is descriptive. It contains no forecast and no test.

Data read directly on 2026-12-23: World Bank open data (five series, 2007 to 2024) and Correlates of War, National Material Capabilities, version 6.0 (last year 2016). Survey figures come from search summaries and are marked.

### Block 1: size, by four published measures

| Measure | United States | China | China / US |
|---|---|---|---|
| Output at market exchange rates, 2024 | 29.30 trillion USD | 18.73 trillion USD | 0.64 |
| Output at purchasing power parity, 2024 | 29.30 trillion | 38.24 trillion | 1.31 |
| Population, 2024 | 340 million | 1,409 million | 4.14 |
| Output per person, 2024 | 86,170 USD | 13,293 USD | 0.15 |
| Beckley's measure: output times output per person, 2024 | | | 0.10 |
| Composite Index of National Capability, 2016 (share of world) | 0.133 | 0.231 | 1.73 |

Parts of the composite index in 2016: military spending 604 against 145 billion USD; military personnel 1.38 against 2.33 million; iron and steel 78 against 808 million tonnes; primary energy 3.29 against 5.68 million (thousand tonnes of coal equivalent).

Finding: the ratio of China to the US runs from 0.10 to 1.73 across the output measures and the two composite measures, and it is 4.14 by population alone. The measures disagree on which country is larger. So "the mass of China" cannot be read from any one of them, and the choice of measure decides the answer. This is the direction problem of the section above, in numbers.

Quirk in the file: the urban population of the US changes from 75 million (2000) to 198 million (2016). That is a change of definition in the data set, and I did not use the column.

### Block 2: response to two shared shocks

Real output growth, percent per year (World Bank):

| | 2007 | 2008 | 2009 | 2010 | 2018 | 2019 | 2020 | 2021 |
|---|---|---|---|---|---|---|---|---|
| United States | 2.0 | 0.1 | -2.6 | 2.7 | 3.0 | 2.6 | -2.1 | 6.2 |
| China | 14.2 | 9.7 | 9.4 | 10.6 | 6.8 | 6.1 | 2.3 | 8.6 |

Change in growth against the mean of the two years before:

| Shock year | United States | China |
|---|---|---|
| 2009 | -3.6 points | -2.5 points |
| 2020 | -4.9 points | -4.1 points |

What this shows and does not show: the two countries moved by similar amounts in both years. That is not a measure of mass. The push was not the same on each (the 2008 crisis began in the US; the 2020 measures differed), each state answered with its own policy, and the response is coupling times force divided by mass, so one number cannot separate them. For 2009 the US "before" years already include the start of the crisis. I record the numbers only to show what a dynamic measure would need: a push of known and equal size.

### Block 3: cohesion

I found no measure that is comparable between the two countries.

- World Values Survey, wave 7: about 64 to 65% in China (2018) chose "most people can be trusted" (search summary). I did not find the US figure from the same survey.
- A Pew survey of February 2025 gives 55% for the US. It is a different survey and cannot be set beside the first.
- Not found in this session: the polarization scores of the V-Dem project and the cohesion indicators of the Fragile States Index.
- A survey answer is a stated belief. Whether stated trust means the same in both countries is a known question that I have not checked.

So the cohesion block is empty. This is the main gap for any statement about "energy with or without cohesion".

### What the table says about method

1. Size has no agreed measure. The output and composite measures differ by a factor of 17 in the ratio, and by a factor of 41 when population alone is included.
2. A dynamic measure of mass needs a controlled push, and history gives none.
3. Cohesion has no comparable series in what I found.

Each of the three blocks therefore ends in a definition problem and not in a number. That matches the existing gap analysis (no working definition of the mass tensor, no common unit).

Limits: two shocks, one output series, one year for the composite index, and summaries only for the surveys.
