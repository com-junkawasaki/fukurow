export const REPO_FULL_NAME = "com-junkawasaki/fukurow" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.com-junkawasaki-fukurow-v1" as const;
export const ONTOLOGY_NAMESPACE = "com.junkawasaki.fukurowowlreasoning" as const;
export const ONTOLOGY_API_NAME = "comJunkawasakiFukurow" as const;
export const ONTOLOGY_DISPLAY_NAME = "Fukurow Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Fukurow WebAssembly-native OWL reasoning engine, modeling its crates, inference pipelines, and knowledge graph artifacts." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "fukurowOwlReasoningToRepositoryAnchor",
    "fromObject": "ReasoningCrate",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "fukurowOwlReasoningToCanonicalParent",
    "fromObject": "ReasoningCrate",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 4 as const;
export const SDK_PACKAGE_NAME = "@itonami/fukurow-owl-reasoning-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ReasoningCrate": "entityId",
  "InferencePipeline": "entityId",
  "KnowledgeGraphArtifact": "entityId",
  "CyberThreatPattern": "entityId",
  "ObservabilityMetric": "entityId",
  "SparqlQueryPlan": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-crate": {
    "objectType": "ReasoningCrate",
    "primaryKey": "entityId"
  },
  "validate-graph": {
    "objectType": "KnowledgeGraphArtifact",
    "primaryKey": "entityId"
  },
  "activate-threat-pattern": {
    "objectType": "CyberThreatPattern",
    "primaryKey": "entityId"
  },
  "optimize-sparql-plan": {
    "objectType": "SparqlQueryPlan",
    "primaryKey": "entityId"
  },
  "escalate-metric-alert": {
    "objectType": "ObservabilityMetric",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
