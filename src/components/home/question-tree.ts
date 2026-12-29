// The tree of questions under "Where these ideas apply".
// docs/applications/index.md shows the same tree with sources and planned topics;
// question-tree.test.ts fails if the two disagree.
// Each leaf links to the section that supports it. A leaf without a link has no page yet.

export type QuestionLink = { href: string; label: string };
export type QuestionLeaf = {
  id: string;
  question: string;
  href?: string;
  status?: string;
  more?: { body: string; links: QuestionLink[] };
};
export type QuestionBranch = { id: string; question: string; note?: string; leaves: QuestionLeaf[] };
export type QuestionGroup = { id: string; title: string; branches: QuestionBranch[] };

export const rootQuestion = 'Which description of a changing thing predicts it best?';

export const questionTree: QuestionGroup[] = [
  {
    id: 'describing',
    title: 'Describing and choosing',
    branches: [
      {
        id: 'simpler',
        question: 'When is a simpler description good enough?',
        leaves: [
          { id: 'cell', question: 'When is it enough to track a cell’s chemistry rather than every atom?', href: '/theory/00_prelude#6-the-representational-efficiency-conjecture' },
          { id: 'newton', question: 'When are Newton’s laws enough, and when is general relativity needed?', href: '/theory/00_prelude#6-the-representational-efficiency-conjecture' },
        ],
      },
      {
        id: 'keep',
        question: 'When should an answer be kept rather than worked out again?',
        leaves: [
          { id: 'habit', question: 'When should a person act on habit rather than think a choice through?', href: '/applications/decision_and_trajectory#34-habitual-vs-deliberative-policy' },
          { id: 'arithmetic', question: 'When should an AI model store the result of arithmetic rather than calculate it?', status: 'Planned, no page yet' },
        ],
      },
      {
        id: 'act',
        question: 'When should something act before it knows everything?',
        note: 'A person, an institution or an AI system often has to act before it can see the whole picture. The project describes a choice as acting on a belief: a set of odds about what’s going on. The belief is then updated as new observations arrive.',
        leaves: [
          {
            id: 'payment',
            question: 'When should an automated helper release a payment rather than hold it?',
            href: '/experiments/control-exchange-decision-pilot',
            status: 'Tested twice, on made-up cases. Neither method did better',
            more: {
              body: 'An automated helper must decide whether to release a payment for a delivered job or hold it. Permission to pay can be withdrawn, and the notice can arrive late. The test compares two compact ways of keeping the same records, using pretend credits and no real money. It ran twice, first on twelve made-up cases and then on 24 new ones. Both runs ended level: neither method did better.',
              links: [
                { href: '/experiments/results/2026-11-26-decision-pilot', label: 'First run: twelve cases' },
                { href: '/experiments/results/2026-11-26-fresh-decision-comparison', label: 'Second run: 24 new cases' },
              ],
            },
          },
          { id: 'explore', question: 'When should you try something new rather than use what you know?', href: '/applications/decision_and_trajectory#33-stochastic-policies-and-exploration' },
          { id: 'nation', question: 'When does a nation respond well to a crisis even though its institutions see it differently?', href: '/applications/decision_and_trajectory#62-a-nation-responding-to-a-crisis' },
        ],
      },
    ],
  },
  {
    id: 'changing',
    title: 'One thing changing',
    branches: [
      {
        id: 'hard',
        question: 'When is a thing hard to change?',
        leaves: [
          { id: 'molecule', question: 'When does a molecule take more energy to break apart?', href: '/theory/05_ontology_and_open_questions#42-testable-predictions-many-entity--social-level' },
          {
            id: 'belief',
            question: 'When does an argument shift a deeply held belief more: when it targets the dominant component, or a minor one?',
            href: '/theory/05_ontology_and_open_questions#41-testable-predictions-individual-entity-level',
            more: {
              body: 'In physics, a body with more mass needs more force to speed up, slow down or turn at the same rate. In Epimechanics, a force is any influence that changes the momentum of a system, its tendency to continue along its current trajectory. An argument that shifts someone’s rate of belief revision is a force. Epimechanics gives a deeply held belief a high mass, because it’s tied to many other things: a person’s identity, memories, emotional ties, habits and social commitments. To change the belief, all of those links have to change at once. “Institutional inertia” maps to high mass too: an institution resists state change because its auto-causal events, the ones that keep it going, are dense and tightly coupled. A new startup has low mass and can change course quickly. As it grows, it gets harder to redirect.',
              links: [{ href: '/theory/01_generalized_mechanics', label: 'Read about mass and resistance to change' }],
            },
          },
          {
            id: 'career',
            question: 'When does a person committed to a career change direction?',
            href: '/applications/decision_and_trajectory#61-a-person-choosing-a-career',
            more: {
              body: 'A person deeply committed to a career identity has a peaked belief state (high confidence around a particular state) that is hard to shift. In Epimechanics, that belief state has mass. Epimechanics predicts that a belief’s mass decomposes into components that can be measured independently, such as identity integration, social reinforcement and emotional valence. It predicts that an intervention targeting the dominant component produces a larger change than an equally intense one targeting a minor component.',
              links: [
                { href: '/applications/decision_and_trajectory', label: 'Read about career choices' },
                { href: '/theory/05_ontology_and_open_questions', label: 'Read the prediction about parts of a belief' },
              ],
            },
          },
          { id: 'reform', question: 'When is an organization harder to reform: with few levels and processes, or with many?', href: '/theory/05_ontology_and_open_questions#42-testable-predictions-many-entity--social-level' },
        ],
      },
      {
        id: 'effort',
        question: 'When does effort become useful change, and when is it lost?',
        leaves: [
          {
            id: 'coordination',
            question: 'When does more coordination help an organization, and when does it slow it down?',
            href: '/applications/efficiency_limits#42-prediction-optimal-viscosity---the-goldilocks-zone',
            more: {
              body: 'Knowledge that nobody shares, two teams doing the same job, and meetings, approvals and status updates all use up effort. The project compares these losses to heat that escapes, to disorder piling up, and to friction. It also proposes that a team needs some coordination. With too little, work gets chaotic. With too much, it slows down.',
              links: [{ href: '/applications/efficiency_limits', label: 'Read about limits on team efficiency' }],
            },
          },
          { id: 'share', question: 'When should a team share what it already knows rather than produce more?', href: '/applications/efficiency_limits#43-prediction-waste-form-determines-intervention' },
        ],
      },
      {
        id: 'surroundings',
        question: 'When does changing the surroundings work better than pushing?',
        leaves: [
          { id: 'mandate', question: 'When does redesigning an institution last longer than a mandate?', href: '/theory/05_ontology_and_open_questions#43-governance-and-policy-utility' },
          { id: 'country', question: 'When does moving to another country change how a person acts?', href: '/theory/01_generalized_mechanics#6-fields-as-domains-of-influence' },
        ],
      },
    ],
  },
  {
    id: 'together',
    title: 'Things together',
    branches: [
      {
        id: 'parts',
        question: 'When do many parts act as one?',
        leaves: [
          { id: 'chemicals', question: 'When does a mixture of chemicals start to sustain itself?', href: '/theory/01c_thermodynamic_emergence_of_life#3-the-phase-transition-to-autocatalysis' },
          { id: 'company', question: 'When does a company act as one thing?', href: '/applications/companies_as_entities#companies-as-meta-entities-the-formal-claim' },
          { id: 'ai-users', question: 'When do an AI system and its users count as one thing?', href: '/theory/02_meta_entities#52-when-does-an-ai-system-become-a-meta-entity' },
        ],
      },
      {
        id: 'relying',
        question: 'When does relying on something else help, and when does it harm?',
        leaves: [
          { id: 'import', question: 'When should a country keep making something itself rather than import it more cheaply?', href: '/theory/02_5_entity_interaction#4b-the-dependency-trap' },
          { id: 'delayed-harm', question: 'When does cheap paint with lead do harm that shows only years later?', href: '/theory/02_5_entity_interaction#4c-bond-degrading-imports-the-lead-example' },
        ],
      },
    ],
  },
  {
    id: 'lasting',
    title: 'Lasting and ending',
    branches: [
      {
        id: 'last',
        question: 'When does a thing last?',
        leaves: [
          { id: 'key-person', question: 'When does losing one key person threaten a whole company?', href: '/applications/companies_as_entities#keystone-bonds-in-companies' },
          { id: 'influence', question: 'When does a person’s influence last after their death?', href: '/theory/04_time_and_soul#b-a-person' },
        ],
      },
      {
        id: 'sudden',
        question: 'When does change come suddenly rather than gradually?',
        leaves: [
          { id: 'growth', question: 'When does a fast-growing organization break down suddenly rather than gradually?', href: '/applications/efficiency_limits#42-prediction-optimal-viscosity---the-goldilocks-zone' },
          { id: 'division', question: 'When does public agreement tip into division, and what shows first?', href: '/theory/05_ontology_and_open_questions#42-testable-predictions-many-entity--social-level' },
        ],
      },
    ],
  },
];
