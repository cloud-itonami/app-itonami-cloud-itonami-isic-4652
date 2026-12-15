import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace haltSupplyChainGovernor {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activatedAt: {
      displayName: 'ActivatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    activePhase: {
      displayName: 'ActivePhase';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governorId: {
      displayName: 'GovernorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isHalted: {
      displayName: 'IsHalted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    processedOrderCount: {
      displayName: 'ProcessedOrderCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Halt the governor to pause all in-flight order processing.
   */
  export interface Params {
    readonly activatedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly activePhase: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorId: ActionParam.PrimitiveType<'string'>;

    readonly isHalted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly processedOrderCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Halt the governor to pause all in-flight order processing.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: haltSupplyChainGovernor.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<haltSupplyChainGovernor.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Halt the governor to pause all in-flight order processing.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} activatedAt
 * @param {ActionParam.PrimitiveType<"string">} activePhase
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} governorId
 * @param {ActionParam.PrimitiveType<"boolean">} [isHalted]
 * @param {ActionParam.PrimitiveType<"integer">} [processedOrderCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface haltSupplyChainGovernor extends ActionDefinition<haltSupplyChainGovernor.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'haltSupplyChainGovernor';
    description: 'Halt the governor to pause all in-flight order processing.';
    displayName: 'Halt Supply Chain Governor';
    modifiedEntities: {
      SupplyChainGovernor: {
        created: true;
        modified: false;
      };
    };
    parameters: haltSupplyChainGovernor.ParamsDefinition;
    rid: 'ri.action.halt-supply-chain-governor';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'halt-supply-chain-governor';

    signatures: haltSupplyChainGovernor.Signatures;
  };
  apiName: 'haltSupplyChainGovernor';
  type: 'action';
  unsanitizedApiName: 'halt-supply-chain-governor';
  osdkMetadata: typeof $osdkMetadata;
}

export const haltSupplyChainGovernor: haltSupplyChainGovernor = {
  apiName: 'haltSupplyChainGovernor',
  type: 'action',
  unsanitizedApiName: 'halt-supply-chain-governor',
  osdkMetadata: $osdkMetadata,
};
