import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace placeVendorSupplyOrder {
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isFulfilled: {
      displayName: 'IsFulfilled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    orderTotal: {
      displayName: 'OrderTotal';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    placedAt: {
      displayName: 'PlacedAt';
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
    vendorName: {
      displayName: 'VendorName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Create a new purchase order to a registered vendor for inventory replenishment.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFulfilled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly orderTotal: ActionParam.PrimitiveType<'double'>;

    readonly placedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vendorName: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new purchase order to a registered vendor for inventory replenishment.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: placeVendorSupplyOrder.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<placeVendorSupplyOrder.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new purchase order to a registered vendor for inventory replenishment.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isFulfilled]
 * @param {ActionParam.PrimitiveType<"double">} orderTotal
 * @param {ActionParam.PrimitiveType<"timestamp">} placedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} vendorName
 */
export interface placeVendorSupplyOrder extends ActionDefinition<placeVendorSupplyOrder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'placeVendorSupplyOrder';
    description: 'Create a new purchase order to a registered vendor for inventory replenishment.';
    displayName: 'Place Vendor Supply Order';
    modifiedEntities: {
      VendorSupplyOrder: {
        created: true;
        modified: false;
      };
    };
    parameters: placeVendorSupplyOrder.ParamsDefinition;
    rid: 'ri.action.place-vendor-supply-order';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'place-vendor-supply-order';

    signatures: placeVendorSupplyOrder.Signatures;
  };
  apiName: 'placeVendorSupplyOrder';
  type: 'action';
  unsanitizedApiName: 'place-vendor-supply-order';
  osdkMetadata: typeof $osdkMetadata;
}

export const placeVendorSupplyOrder: placeVendorSupplyOrder = {
  apiName: 'placeVendorSupplyOrder',
  type: 'action',
  unsanitizedApiName: 'place-vendor-supply-order',
  osdkMetadata: $osdkMetadata,
};
