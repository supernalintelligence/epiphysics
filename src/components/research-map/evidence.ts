import { claimsIn, type ResearchMapData } from './model';

export const EVIDENCE_ORIGINS = {
  research_interpretation: { label: 'Research interpretation', description: 'A source-grounded interpretation or limit on transferring a result. Read the argument separately from the reported theorem and its application checks.' },
  local_observation: { label: 'Local observation', description: 'Measured on retained documents or an actual document artifact. Read the linked record for the sample, method and limits.' },
  published_research: { label: 'Published research', description: 'A result reported by external researchers. This project has not reproduced it.' },
  source_documentation: { label: 'Source documentation', description: 'A statement grounded in protocol or standards documentation, rather than a project experiment.' },
  simulation: { label: 'Scripted simulation', description: 'Measured in deliberately constructed cases. These results do not estimate real-world reliability.' },
  hypothesis: { label: 'Hypothesis', description: 'A proposed relationship or research direction. Its citations do not turn it into a demonstrated result.' },
  definition: { label: 'Definition or method', description: 'A declared concept or measurement rule, rather than an empirical finding.' },
  unclassified: { label: 'Origin not reviewed', description: 'This claim has no evidence-origin review for the current map. Do not infer its origin from “Observed” or “Reported”.' },
} as const;
export type EvidenceOrigin = keyof typeof EVIDENCE_ORIGINS;

// Curator annotations for this exact public export. Keep the source catalog and
// its evidence edges unchanged. A different export requires a new origin review.
export const REVIEWED_PAYLOAD_HASH = '4231a2e36129ae079debb086dc339f062e81abe1cd4a27a0af45e967a3eebf8a';
export const REVIEWED_ORIGINS: Readonly<Record<string, EvidenceOrigin>> = {
  claim_euclidean_price: 'published_research',
  claim_tensor_transfer_limit: 'research_interpretation',
  claim_concentration: 'hypothesis',
  claim_decision_information_result: 'simulation',
  claim_decision_late_rights: 'simulation',
  claim_decision_retention_result: 'simulation',
  claim_exchange: 'hypothesis',
  claim_exchange_quality_gap: 'simulation',
  claim_feedback: 'published_research',
  claim_first_dated_delivery: 'local_observation',
  claim_fixed_clause_probe_result: 'local_observation',
  claim_fresh_decision_retention: 'simulation',
  claim_graph_task: 'hypothesis',
  claim_historical_state_retrieval: 'hypothesis',
  claim_interchange: 'source_documentation',
  claim_meta: 'definition',
  claim_newer: 'definition',
  claim_portability: 'hypothesis',
  claim_support_bundle_definition: 'definition',
  claim_temporal: 'definition',
  claim_transparency_scope: 'source_documentation',
  claim_witness: 'source_documentation',
};

export function evidenceOrigin(data: ResearchMapData, claimId: string): EvidenceOrigin {
  return data.payloadHash === REVIEWED_PAYLOAD_HASH ? REVIEWED_ORIGINS[claimId] ?? 'unclassified' : 'unclassified';
}

export function evidenceCounts(data: ResearchMapData) {
  const counts = Object.fromEntries(Object.keys(EVIDENCE_ORIGINS).map(key => [key, 0])) as Record<EvidenceOrigin, number>;
  for (const claim of claimsIn(data)) counts[evidenceOrigin(data, claim.id)]++;
  return counts;
}

export function startingClaim(data: ResearchMapData) {
  const claims = claimsIn(data);
  return claims.find(claim => claim.id === 'claim_fixed_clause_probe_result'
    && evidenceOrigin(data, claim.id) === 'local_observation') ?? claims[0] ?? null;
}
