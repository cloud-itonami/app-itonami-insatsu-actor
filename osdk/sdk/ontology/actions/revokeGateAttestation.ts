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
    attestationDigest: {
      displayName: 'AttestationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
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
    gateLevel: {
      displayName: 'GateLevel';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    revocationTimestamp: {
      displayName: 'RevocationTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    revoked: {
      displayName: 'Revoked';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
   * Revokes an existing gate attestation, preventing any cell plan that depends on it from proceeding to execution.
   */
  export interface Params {
    readonly attestationDigest: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly gateLevel?: ActionParam.PrimitiveType<'integer'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly revocationTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly revoked: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Revokes an existing gate attestation, preventing any cell plan that depends on it from proceeding to execution.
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
 * Revokes an existing gate attestation, preventing any cell plan that depends on it from proceeding to execution.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} attestationDigest
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} [gateLevel]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} revocationTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} revoked
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface revokeGateAttestation extends ActionDefinition<revokeGateAttestation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'revokeGateAttestation';
    description: 'Revokes an existing gate attestation, preventing any cell plan that depends on it from proceeding to execution.';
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
