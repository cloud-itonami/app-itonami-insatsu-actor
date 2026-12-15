export const REPO_FULL_NAME = "cloud-itonami/app-itonami-insatsu-actor" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-insatsu-actor-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.insatsuactorplanning" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiInsatsuActor" as const;
export const ONTOLOGY_DISPLAY_NAME = "Insatsu Actor Planning Boundary" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the actor identity, DID composition, and pure cell-plan boundary of a cloud print-and-mail network actor that plans records but never executes them." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/insatsu-actor-planning-osdk/1" as const;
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
  "RecordEffect": "entityId",
  "StorageProfile": "entityId",
  "MurakumoBoundary": "entityId"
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
