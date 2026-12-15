import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace revokeGateAttestation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    attestationType: {
      displayName: 'AttestationType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    expiresAt: {
      displayName: 'ExpiresAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isGranted: {
      displayName: 'IsGranted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    issuedAt: {
      displayName: 'IssuedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Marks a gate attestation as no longer granted, preventing any cell plans gated by it from proceeding.
   */
  export interface Params {
    readonly attestationType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expiresAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isGranted: ActionParam.PrimitiveType<'boolean'>;

    readonly issuedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a gate attestation as no longer granted, preventing any cell plans gated by it from proceeding.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: revokeGateAttestation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<revokeGateAttestation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a gate attestation as no longer granted, preventing any cell plans gated by it from proceeding.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} attestationType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [expiresAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isGranted
 * @param {ActionParam.PrimitiveType<"timestamp">} issuedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface revokeGateAttestation extends ActionDefinition<revokeGateAttestation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'revokeGateAttestation';
    description: 'Marks a gate attestation as no longer granted, preventing any cell plans gated by it from proceeding.';
    displayName: 'Revoke Gate Attestation';
    modifiedEntities: {
      GateAttestation: {
        created: true;
        modified: false;
      };
    };
    parameters: revokeGateAttestation.ParamsDefinition;
    rid: 'ri.action.revoke-gate-attestation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'revoke-gate-attestation';

    signatures: revokeGateAttestation.Signatures;
  };
  apiName: 'revokeGateAttestation';
  type: 'action';
  unsanitizedApiName: 'revoke-gate-attestation';
  osdkMetadata: typeof $osdkMetadata;
}

export const revokeGateAttestation: revokeGateAttestation = {
  apiName: 'revokeGateAttestation',
  type: 'action',
  unsanitizedApiName: 'revoke-gate-attestation',
  osdkMetadata: $osdkMetadata,
};
