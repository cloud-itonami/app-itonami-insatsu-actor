export const REPO_FULL_NAME = "cloud-itonami/app-itonami-insatsu-actor" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-insatsu-actor-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.insatsuactorboundary" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiInsatsuActor" as const;
export const ONTOLOGY_DISPLAY_NAME = "Insatsu Actor Boundary Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the actor identity and pure planning boundary of a cloud print-and-mail network, where cell plans are evaluated against gate attestations and Murakumo purity before any record ef" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "insatsuActorBoundaryToRepositoryAnchor",
    "fromObject": "ActorIdentity",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "insatsuActorBoundaryToCanonicalParent",
    "fromObject": "ActorIdentity",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
export const SDK_PACKAGE_NAME = "@itonami/insatsu-actor-boundary-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ActorIdentity": "entityId",
  "CellPlan": "entityId",
  "GateAttestation": "entityId",
  "MurakumoBoundary": "entityId",
  "RecordEffect": "entityId",
  "StorageProfile": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-actor-identity": {
    "objectType": "ActorIdentity",
    "primaryKey": "entityId"
  },
  "evaluate-cell-plan": {
    "objectType": "CellPlan",
    "primaryKey": "entityId"
  },
  "revoke-gate-attestation": {
    "objectType": "GateAttestation",
    "primaryKey": "entityId"
  },
  "verify-murakumo-purity": {
    "objectType": "MurakumoBoundary",
    "primaryKey": "entityId"
  },
  "update-storage-profile": {
    "objectType": "StorageProfile",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
