import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objReasoningCrate = defineObject({
  apiName: "ReasoningCrate",
  displayName: "Reasoning Crate",
  pluralDisplayName: "Reasoning Crates",
  description: "A Rust crate within the Fukurow workspace that implements a specific reasoning or knowledge-graph capability.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    crateName: str(),
    version: str(),
    edition: str(),
    isWasmCompatible: bool(),
    lastUpdated: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInferencePipeline = defineObject({
  apiName: "InferencePipeline",
  displayName: "Inference Pipeline",
  pluralDisplayName: "Inference Pipelines",
  description: "A configured reasoning pipeline that chains inference steps such as tableau solving, rule application, and SPARQL evaluation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pipelineName: str(),
    stepCount: int(),
    throughputPerSecond: dbl(),
    isActive: bool(),
    created: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKnowledgeGraphArtifact = defineObject({
  apiName: "KnowledgeGraphArtifact",
  displayName: "Knowledge Graph Artifact",
  pluralDisplayName: "Knowledge Graph Artifacts",
  description: "An RDF/OWL knowledge graph artifact loaded or produced by the Fukurow engine.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    format: str(),
    tripleCount: int(),
    namespace: str(),
    isValid: bool(),
    loadedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCyberThreatPattern = defineObject({
  apiName: "CyberThreatPattern",
  displayName: "Cyber Threat Pattern",
  pluralDisplayName: "Cyber Threat Patterns",
  description: "A detection pattern defined in the fukurow-domain-cyber crate for identifying security anomalies.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    patternId: str(),
    severity: str(),
    detectionConfidence: dbl(),
    isEnabled: bool(),
    lastTriggered: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objObservabilityMetric = defineObject({
  apiName: "ObservabilityMetric",
  displayName: "Observability Metric",
  pluralDisplayName: "Observability Metrics",
  description: "A runtime metric emitted by the Fukurow observability crate for monitoring engine health and performance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    metricName: str(),
    metricValue: dbl(),
    unit: str(),
    isAlerting: bool(),
    collectedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSparqlQueryPlan = defineObject({
  apiName: "SparqlQueryPlan",
  displayName: "SPARQL Query Plan",
  pluralDisplayName: "SPARQL Query Plans",
  description: "An optimized execution plan produced by the fukurow-sparql optimizer for a given SPARQL query.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    queryText: str(),
    estimatedCost: dbl(),
    operatorCount: int(),
    isCompliant: bool(),
    optimizedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkContainsCrate = defineLink({
  apiName: "containsCrate",
  one: {
    object: objInferencePipeline,
    metadata: {
      apiName: "crates",
      displayName: "crates",
      pluralDisplayName: "crates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReasoningCrate,
    metadata: {
      apiName: "pipeline",
      displayName: "pipeline",
      pluralDisplayName: "pipeline",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLoadsArtifact = defineLink({
  apiName: "loadsArtifact",
  one: {
    object: objInferencePipeline,
    metadata: {
      apiName: "artifacts",
      displayName: "artifacts",
      pluralDisplayName: "artifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKnowledgeGraphArtifact,
    metadata: {
      apiName: "pipeline",
      displayName: "pipeline",
      pluralDisplayName: "pipeline",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDetectsPattern = defineLink({
  apiName: "detectsPattern",
  one: {
    object: objKnowledgeGraphArtifact,
    metadata: {
      apiName: "patterns",
      displayName: "patterns",
      pluralDisplayName: "patterns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCyberThreatPattern,
    metadata: {
      apiName: "artifact",
      displayName: "artifact",
      pluralDisplayName: "artifact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEmitsMetric = defineLink({
  apiName: "emitsMetric",
  one: {
    object: objReasoningCrate,
    metadata: {
      apiName: "metrics",
      displayName: "metrics",
      pluralDisplayName: "metrics",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objObservabilityMetric,
    metadata: {
      apiName: "crate",
      displayName: "crate",
      pluralDisplayName: "crate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOptimizesQuery = defineLink({
  apiName: "optimizesQuery",
  one: {
    object: objInferencePipeline,
    metadata: {
      apiName: "queryPlans",
      displayName: "queryPlans",
      pluralDisplayName: "queryPlans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSparqlQueryPlan,
    metadata: {
      apiName: "pipeline",
      displayName: "pipeline",
      pluralDisplayName: "pipeline",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "fukurowOwlReasoningToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "fukurowOwlReasoningGovernedRecords",
      displayName: "fukurowOwlReasoningGovernedRecords",
      pluralDisplayName: "fukurowOwlReasoningGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReasoningCrate,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "fukurowOwlReasoningToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "fukurowOwlReasoningDomainItems",
      displayName: "fukurowOwlReasoningDomainItems",
      pluralDisplayName: "fukurowOwlReasoningDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReasoningCrate,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterCrate = defineCreateObjectAction({
  objectType: objReasoningCrate,
  apiName: "register-crate",
  displayName: "Register Crate",
  description: "Register a new Fukurow workspace crate into the ontology with its metadata and WebAssembly compatibility flag.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    crateName: reqStr(),
    version: reqStr(),
    edition: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateGraph = defineCreateObjectAction({
  objectType: objKnowledgeGraphArtifact,
  apiName: "validate-graph",
  displayName: "Validate Knowledge Graph",
  description: "Run SHACL validation against a loaded knowledge graph artifact and update its isValid property.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    format: reqStr(),
    tripleCount: reqInt(),
    namespace: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateThreatPattern = defineCreateObjectAction({
  objectType: objCyberThreatPattern,
  apiName: "activate-threat-pattern",
  displayName: "Activate Threat Pattern",
  description: "Enable a cyber threat detection pattern for active monitoring within the SIEM integration.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    patternId: reqStr(),
    severity: reqStr(),
    detectionConfidence: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionOptimizeSparqlPlan = defineCreateObjectAction({
  objectType: objSparqlQueryPlan,
  apiName: "optimize-sparql-plan",
  displayName: "Optimize SPARQL Plan",
  description: "Trigger the SPARQL optimizer to produce an algebraically optimized execution plan for a query.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    queryText: reqStr(),
    estimatedCost: reqDbl(),
    operatorCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateMetricAlert = defineCreateObjectAction({
  objectType: objObservabilityMetric,
  apiName: "escalate-metric-alert",
  displayName: "Escalate Metric Alert",
  description: "Mark an observability metric as alerting when it exceeds configured thresholds.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    metricName: reqStr(),
    metricValue: reqDbl(),
    unit: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
