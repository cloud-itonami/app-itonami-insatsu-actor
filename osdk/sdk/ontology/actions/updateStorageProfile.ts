import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateStorageProfile {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    configuredAt: {
      displayName: 'ConfiguredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isDefault: {
      displayName: 'IsDefault';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    maxRecordSizeBytes: {
      displayName: 'MaxRecordSizeBytes';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    profileName: {
      displayName: 'ProfileName';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Updates constraints and targets in a storage profile from storage-profile.edn configuration.
   */
  export interface Params {
    readonly configuredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDefault: ActionParam.PrimitiveType<'boolean'>;

    readonly maxRecordSizeBytes: ActionParam.PrimitiveType<'double'>;

    readonly profileName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates constraints and targets in a storage profile from storage-profile.edn configuration.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateStorageProfile.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateStorageProfile.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates constraints and targets in a storage profile from storage-profile.edn configuration.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [configuredAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isDefault
 * @param {ActionParam.PrimitiveType<"double">} maxRecordSizeBytes
 * @param {ActionParam.PrimitiveType<"string">} profileName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateStorageProfile extends ActionDefinition<updateStorageProfile.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateStorageProfile';
    description: 'Updates constraints and targets in a storage profile from storage-profile.edn configuration.';
    displayName: 'Update Storage Profile';
    modifiedEntities: {
      StorageProfile: {
        created: true;
        modified: false;
      };
    };
    parameters: updateStorageProfile.ParamsDefinition;
    rid: 'ri.action.update-storage-profile';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-storage-profile';

    signatures: updateStorageProfile.Signatures;
  };
  apiName: 'updateStorageProfile';
  type: 'action';
  unsanitizedApiName: 'update-storage-profile';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateStorageProfile: updateStorageProfile = {
  apiName: 'updateStorageProfile',
  type: 'action',
  unsanitizedApiName: 'update-storage-profile',
  osdkMetadata: $osdkMetadata,
};
