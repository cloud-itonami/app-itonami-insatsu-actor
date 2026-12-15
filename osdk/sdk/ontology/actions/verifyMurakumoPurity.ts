import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyMurakumoPurity {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    functionCount: {
      displayName: 'FunctionCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    hasKeyAccess: {
      displayName: 'HasKeyAccess';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    hasSocketAccess: {
      displayName: 'HasSocketAccess';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastVerifiedAt: {
      displayName: 'LastVerifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    sourcePath: {
      displayName: 'SourcePath';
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
   * Runs verification checks on the murakumo.cljk boundary to confirm it opens no sockets, holds no keys, and writes to no PDS.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly functionCount: ActionParam.PrimitiveType<'integer'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hasKeyAccess?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly hasSocketAccess: ActionParam.PrimitiveType<'boolean'>;

    readonly lastVerifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly sourcePath: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs verification checks on the murakumo.cljk boundary to confirm it opens no sockets, holds no keys, and writes to no PDS.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyMurakumoPurity.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyMurakumoPurity.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs verification checks on the murakumo.cljk boundary to confirm it opens no sockets, holds no keys, and writes to no PDS.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} functionCount
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [hasKeyAccess]
 * @param {ActionParam.PrimitiveType<"boolean">} hasSocketAccess
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastVerifiedAt]
 * @param {ActionParam.PrimitiveType<"string">} sourcePath
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyMurakumoPurity extends ActionDefinition<verifyMurakumoPurity.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyMurakumoPurity';
    description: 'Runs verification checks on the murakumo.cljk boundary to confirm it opens no sockets, holds no keys, and writes to no PDS.';
    displayName: 'Verify Murakumo Purity';
    modifiedEntities: {
      MurakumoBoundary: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyMurakumoPurity.ParamsDefinition;
    rid: 'ri.action.verify-murakumo-purity';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-murakumo-purity';

    signatures: verifyMurakumoPurity.Signatures;
  };
  apiName: 'verifyMurakumoPurity';
  type: 'action';
  unsanitizedApiName: 'verify-murakumo-purity';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyMurakumoPurity: verifyMurakumoPurity = {
  apiName: 'verifyMurakumoPurity',
  type: 'action',
  unsanitizedApiName: 'verify-murakumo-purity',
  osdkMetadata: $osdkMetadata,
};
