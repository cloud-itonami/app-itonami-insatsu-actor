import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace evaluateCellPlan {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    effectCount: {
      displayName: 'EffectCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    generatedAt: {
      displayName: 'GeneratedAt';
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
    isPure: {
      displayName: 'IsPure';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    planStatus: {
      displayName: 'PlanStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalPayloadBytes: {
      displayName: 'TotalPayloadBytes';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Invokes the pure cell-plan function to produce a :blocked or :ready plan with :mst/put-record effect descriptions based on gate attestations.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly effectCount: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly generatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPure?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly planStatus: ActionParam.PrimitiveType<'string'>;

    readonly totalPayloadBytes: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Invokes the pure cell-plan function to produce a :blocked or :ready plan with :mst/put-record effect descriptions based on gate attestations.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: evaluateCellPlan.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<evaluateCellPlan.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Invokes the pure cell-plan function to produce a :blocked or :ready plan with :mst/put-record effect descriptions based on gate attestations.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} effectCount
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [generatedAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPure]
 * @param {ActionParam.PrimitiveType<"string">} planStatus
 * @param {ActionParam.PrimitiveType<"double">} totalPayloadBytes
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface evaluateCellPlan extends ActionDefinition<evaluateCellPlan.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'evaluateCellPlan';
    description: 'Invokes the pure cell-plan function to produce a :blocked or :ready plan with :mst/put-record effect descriptions based on gate attestations.';
    displayName: 'Evaluate Cell Plan';
    modifiedEntities: {
      CellPlan: {
        created: true;
        modified: false;
      };
    };
    parameters: evaluateCellPlan.ParamsDefinition;
    rid: 'ri.action.evaluate-cell-plan';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'evaluate-cell-plan';

    signatures: evaluateCellPlan.Signatures;
  };
  apiName: 'evaluateCellPlan';
  type: 'action';
  unsanitizedApiName: 'evaluate-cell-plan';
  osdkMetadata: typeof $osdkMetadata;
}

export const evaluateCellPlan: evaluateCellPlan = {
  apiName: 'evaluateCellPlan',
  type: 'action',
  unsanitizedApiName: 'evaluate-cell-plan',
  osdkMetadata: $osdkMetadata,
};
