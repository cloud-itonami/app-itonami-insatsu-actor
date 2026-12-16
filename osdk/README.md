<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-insatsu-actor — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-insatsu-actor-v1`
- **Display Name**: Insatsu Actor Boundary Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `insatsuActorBoundaryToRepositoryAnchor` -> `gov.RepositoryAnchor`, `insatsuActorBoundaryToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ActorIdentity` (PK: `entityId`) — The DID-based identity manifest for this actor, establishing who this actor is within the cloud print-and-mail network.
- `CellPlan` (PK: `entityId`) — A pure planning artifact describing what records this actor would write, evaluated as :blocked or :ready with mst/put-record effect descriptions.
- `GateAttestation` (PK: `entityId`) — An attestation record governing whether a cell plan may proceed, revocable by the actor boundary.
- `MurakumoBoundary` (PK: `entityId`) — The purity boundary enforced by src/insatsu/murakumo.cljc, ensuring no socket, key, or PDS write occurs within the planning process.
- `RecordEffect` (PK: `entityId`) — A description of a single mst/put-record effect that a cell plan would produce, reviewable as a value before anything leaves the process.
- `StorageProfile` (PK: `entityId`) — A configuration profile governing storage behavior for the actor, defined in storage-profile.edn and updatable via updateStorageProfile action.
