<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# com-junkawasaki/fukurow — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.com-junkawasaki-fukurow-v1`
- **Display Name**: Fukurow Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `fukurowOwlReasoningToRepositoryAnchor` -> `gov.RepositoryAnchor`, `fukurowOwlReasoningToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 4 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ReasoningCrate` (PK: `entityId`) — A Rust crate within the Fukurow workspace that implements a specific reasoning or knowledge-graph capability.
- `InferencePipeline` (PK: `entityId`) — A configured reasoning pipeline that chains inference steps such as tableau solving, rule application, and SPARQL evaluation.
- `KnowledgeGraphArtifact` (PK: `entityId`) — An RDF/OWL knowledge graph artifact loaded or produced by the Fukurow engine.
- `CyberThreatPattern` (PK: `entityId`) — A detection pattern defined in the fukurow-domain-cyber crate for identifying security anomalies.
- `ObservabilityMetric` (PK: `entityId`) — A runtime metric emitted by the Fukurow observability crate for monitoring engine health and performance.
- `SparqlQueryPlan` (PK: `entityId`) — An optimized execution plan produced by the fukurow-sparql optimizer for a given SPARQL query.
