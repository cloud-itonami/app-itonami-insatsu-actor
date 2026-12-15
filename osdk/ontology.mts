import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-insatsu-actor under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objActorIdentity = defineObject({
  apiName: "ActorIdentity",
  displayName: "Actor Identity",
  pluralDisplayName: "Actor Identitys",
  description: "The DID-based identity of the insatsu actor, composed from actor-manifest.jsonld and .well-known/did.json.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    didValue: str(),
    manifestUri: str(),
    didDocUri: str(),
    isRevoked: bool(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCellPlan = defineObject({
  apiName: "CellPlan",
  displayName: "Cell Plan",
  pluralDisplayName: "Cell Plans",
  description: "The pure planning artifact returned by cell-plan; contains :blocked or :ready status and effect descriptions for records that would be written.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    planStatus: str(),
    effectCount: int(),
    totalPayloadBytes: dbl(),
    generatedAt: ts(),
    isPure: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGateAttestation = defineObject({
  apiName: "GateAttestation",
  displayName: "Gate Attestation",
  pluralDisplayName: "Gate Attestations",
  description: "An attestation record that gates whether a cell plan is allowed to proceed; derived from gate attestations supplied to the planning boundary.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    attestationType: str(),
    isGranted: bool(),
    issuedAt: ts(),
    expiresAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRecordEffect = defineObject({
  apiName: "RecordEffect",
  displayName: "Record Effect",
  pluralDisplayName: "Record Effects",
  description: "A :mst/put-record effect description within a cell plan; describes what record would be written if the plan were executed, without performing any write.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    targetCollection: str(),
    recordKey: str(),
    payloadSizeBytes: dbl(),
    isExecutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStorageProfile = defineObject({
  apiName: "StorageProfile",
  displayName: "Storage Profile",
  pluralDisplayName: "Storage Profiles",
  description: "Configuration profile defining storage targets and constraints for the actor's planned record writes, sourced from storage-profile.edn.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    profileName: str(),
    maxRecordSizeBytes: dbl(),
    isDefault: bool(),
    configuredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMurakumoBoundary = defineObject({
  apiName: "MurakumoBoundary",
  displayName: "Murakumo Boundary",
  pluralDisplayName: "Murakumo Boundarys",
  description: "The pure .cljc planning boundary implemented in src/insatsu/murakumo.cljk; represents the code artifact that enforces the plan-does-not-execute separation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourcePath: str(),
    functionCount: int(),
    hasSocketAccess: bool(),
    hasKeyAccess: bool(),
    lastVerifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkActorIdentityHasCellPlan = defineLink({
  apiName: "actorIdentityHasCellPlan",
  one: {
    object: objActorIdentity,
    metadata: {
      apiName: "cellPlans",
      displayName: "cellPlans",
      pluralDisplayName: "cellPlans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCellPlan,
    metadata: {
      apiName: "actorIdentity",
      displayName: "actorIdentity",
      pluralDisplayName: "actorIdentity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCellPlanContainsRecordEffect = defineLink({
  apiName: "cellPlanContainsRecordEffect",
  one: {
    object: objCellPlan,
    metadata: {
      apiName: "recordEffects",
      displayName: "recordEffects",
      pluralDisplayName: "recordEffects",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRecordEffect,
    metadata: {
      apiName: "cellPlan",
      displayName: "cellPlan",
      pluralDisplayName: "cellPlan",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGateAttestationGatesCellPlan = defineLink({
  apiName: "gateAttestationGatesCellPlan",
  one: {
    object: objGateAttestation,
    metadata: {
      apiName: "gatedCellPlans",
      displayName: "gatedCellPlans",
      pluralDisplayName: "gatedCellPlans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCellPlan,
    metadata: {
      apiName: "gateAttestation",
      displayName: "gateAttestation",
      pluralDisplayName: "gateAttestation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorIdentityUsesStorageProfile = defineLink({
  apiName: "actorIdentityUsesStorageProfile",
  one: {
    object: objActorIdentity,
    metadata: {
      apiName: "storageProfiles",
      displayName: "storageProfiles",
      pluralDisplayName: "storageProfiles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStorageProfile,
    metadata: {
      apiName: "actorIdentity",
      displayName: "actorIdentity",
      pluralDisplayName: "actorIdentity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMurakumoBoundaryProducesCellPlan = defineLink({
  apiName: "murakumoBoundaryProducesCellPlan",
  one: {
    object: objMurakumoBoundary,
    metadata: {
      apiName: "producedCellPlans",
      displayName: "producedCellPlans",
      pluralDisplayName: "producedCellPlans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCellPlan,
    metadata: {
      apiName: "murakumoBoundary",
      displayName: "murakumoBoundary",
      pluralDisplayName: "murakumoBoundary",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterActorIdentity = defineCreateObjectAction({
  objectType: objActorIdentity,
  apiName: "register-actor-identity",
  displayName: "Register Actor Identity",
  description: "Registers a new actor identity by composing a DID from the actor-manifest.jsonld and .well-known/did.json artifacts.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    didValue: reqStr(),
    manifestUri: reqStr(),
    didDocUri: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateCellPlan = defineCreateObjectAction({
  objectType: objCellPlan,
  apiName: "evaluate-cell-plan",
  displayName: "Evaluate Cell Plan",
  description: "Invokes the pure cell-plan function to produce a :blocked or :ready plan with :mst/put-record effect descriptions based on gate attestations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    planStatus: reqStr(),
    effectCount: reqInt(),
    totalPayloadBytes: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRevokeGateAttestation = defineCreateObjectAction({
  objectType: objGateAttestation,
  apiName: "revoke-gate-attestation",
  displayName: "Revoke Gate Attestation",
  description: "Marks a gate attestation as no longer granted, preventing any cell plans gated by it from proceeding.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    attestationType: reqStr(),
    isGranted: reqBool(),
    issuedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyMurakumoPurity = defineCreateObjectAction({
  objectType: objMurakumoBoundary,
  apiName: "verify-murakumo-purity",
  displayName: "Verify Murakumo Purity",
  description: "Runs verification checks on the murakumo.cljk boundary to confirm it opens no sockets, holds no keys, and writes to no PDS.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourcePath: reqStr(),
    functionCount: reqInt(),
    hasSocketAccess: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateStorageProfile = defineCreateObjectAction({
  objectType: objStorageProfile,
  apiName: "update-storage-profile",
  displayName: "Update Storage Profile",
  description: "Updates constraints and targets in a storage profile from storage-profile.edn configuration.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    profileName: reqStr(),
    maxRecordSizeBytes: reqDbl(),
    isDefault: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
