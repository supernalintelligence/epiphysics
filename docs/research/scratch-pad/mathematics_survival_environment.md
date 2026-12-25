# Mathematics as a limit under representability and survivability

Draft, 2026-12-01. A rough working note. It is not on the website and it is not a result.
Labels: OWNER (the owner's words), RECORD (a repo page, with lines), MINE (my inference), OPEN (not defined yet).

## OWNER

"Math exists in an enviornment of logial v&v and that is the environment htat exists to make it survive becuase that environment has evolved to require that. (like all of science). validation and verification. Other things exist in an dnvironment where v&v do not always lead to survival but help. so there is stochasticiy in this. w ehave to consider this moret carfully and see thatmathematics is a limit of convergence space under representability and survivability"

My reading in four claims:
1. Mathematics persists in an environment whose tests are logical verification and validation, and survival there requires passing them.
2. That environment evolved to require this, as for science generally.
3. Other things persist in environments where verification and validation help but do not decide survival, so survival there is stochastic.
4. Mathematics is a limit of a convergence space, under representability and survivability.

## What the records already hold

- RECORD: the survival rule. A representation is extant when its basin depth clears the perturbation of its environment, and the surviving set is S(E) = {X : dV(X) > dE_E} (docs/theory/glossary.md:32-38). Extant grades against existence, which is measurable (docs/theory/05_ontology_and_open_questions.md:245).
- RECORD: the same rule for verification. A representation persists if it survives every test its environment applies, and each checker is a binary test (docs/research/science_of_mathematics.md:104). That note says the basin quantities do not transfer to a static proof, and calls the rest an analogy.
- RECORD: environments are plural, and a representation can pass every machine checker and fail the human reader's environment (science_of_mathematics.md:105). Validation in mathematics is partly social (same file, line 107).
- RECORD: the stochastic extension. Epimechanics as stated is the deterministic limit of a stochastic extension that is not yet developed: a Fokker-Planck equation for the distribution over X, or Langevin dynamics with a noise term (05_ontology_and_open_questions.md:349-351).
- RECORD: a selection principle for descriptive systems: only those that survive self-application stay coherent (05_ontology_and_open_questions.md:631-635).

## Where the owner's statement fits, and where it does not yet

- MINE: claims 1 and 3 read as one family. Survival probability P(survive | X, E) depends on how strongly the environment's verification step gates survival.
  - Mathematics: the gate is a hard threshold. A failed check removes the representation, so P is close to 0 or 1.
  - Other domains: verification shifts P without fixing it, so survival is a random outcome.
  - This links to the stochastic extension in the records: the deterministic case is the sharp-threshold limit of a noisy one.
- MINE: this makes the existing mathematics note's binary checkers one end of a range. That is a refinement of lines 104-105, not a contradiction.
- OPEN: the claim that the environment evolved to require verification (claim 2) is a historical claim. No record supports or tests it.
- OPEN: "limit of a convergence space" needs a defined space, a notion of convergence and a topology. Candidates are the set of representations, the set of environments, or a sequence of tests. Nothing in the records defines any of them.
- OPEN: "representability" has a record meaning only inside Epimechanics (X is a representation, an entity is anything representable, docs/theory/index.md and CLAUDE.md conventions). Whether mathematics is representable in the same sense is not stated.
- OPEN: how "survivability" is measured for a mathematical object. The glossary measure (dV against dE) does not apply to a static proof, as the mathematics note says.

## What this does not claim

- It is not a theorem or a derivation.
- The mathematics note stays a draft. Nothing here goes on a visitor page. Under the rule on analogies, a claim about people or institutions needs a named quantity in the theory first.

## Decisions only the owner can make

1. Which space and notion of convergence is meant by "limit" (representations, environments or tests).
2. Whether claim 2 (the environment evolved to require verification) is to be treated as a hypothesis to test or as background.
3. Whether the stochastic extension is the place to develop this, with P(survive) as the new quantity.

## Owner answer, 2026-12-01

OWNER: "limit i verifiable." (answer to: what does "limit" range over: representations, environments or tests?)

- MINE, my reading: the limit is taken over verification. Mathematics is what remains verifiable as the tests applied become stricter or more numerous. This is the `tests` option. It matches the mathematics note, where each checker is a binary test and a new independent checker adds a test to the environment (docs/research/science_of_mathematics.md:104).
- Settled by this answer: the thing that varies along the sequence is the set of tests, not the set of representations or environments.
- OPEN: "verifiable" (could be checked) and "verified" (has been checked) differ. The limit set depends on which one is meant. A statement can be verifiable and not yet verified.
- OPEN: a limit needs an order on the tests (for example, one test set contains another) and a rule for convergence. A sequence of nested test sets gives a decreasing family of surviving sets. Whether that family is nested or can be ordered at all is not shown.
- OPEN: how the stochastic side connects. Where verification only helps survival, the survival probability depends on the tests passed. Whether the same sequence of tests gives a limit there is not defined.
