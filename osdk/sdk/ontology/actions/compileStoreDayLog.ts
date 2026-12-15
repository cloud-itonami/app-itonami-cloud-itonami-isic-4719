import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace compileStoreDayLog {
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
    logDate: {
      displayName: 'LogDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    staffCoverageRatio: {
      displayName: 'StaffCoverageRatio';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    totalReturnCount: {
      displayName: 'TotalReturnCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    totalSalesAmount: {
      displayName: 'TotalSalesAmount';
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
   * Aggregate the day's transactions, returns, and staff coverage into a daily operational summary.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly logDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly staffCoverageRatio?: ActionParam.PrimitiveType<'double'> | null;

    readonly totalReturnCount: ActionParam.PrimitiveType<'integer'>;

    readonly totalSalesAmount: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Aggregate the day's transactions, returns, and staff coverage into a daily operational summary.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: compileStoreDayLog.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<compileStoreDayLog.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Aggregate the day's transactions, returns, and staff coverage into a daily operational summary.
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
 * @param {ActionParam.PrimitiveType<"timestamp">} logDate
 * @param {ActionParam.PrimitiveType<"double">} [staffCoverageRatio]
 * @param {ActionParam.PrimitiveType<"integer">} totalReturnCount
 * @param {ActionParam.PrimitiveType<"double">} totalSalesAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface compileStoreDayLog extends ActionDefinition<compileStoreDayLog.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'compileStoreDayLog';
    description: "Aggregate the day's transactions, returns, and staff coverage into a daily operational summary.";
    displayName: 'Compile Store Day Log';
    modifiedEntities: {
      StoreDayLog: {
        created: true;
        modified: false;
      };
    };
    parameters: compileStoreDayLog.ParamsDefinition;
    rid: 'ri.action.compile-store-day-log';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'compile-store-day-log';

    signatures: compileStoreDayLog.Signatures;
  };
  apiName: 'compileStoreDayLog';
  type: 'action';
  unsanitizedApiName: 'compile-store-day-log';
  osdkMetadata: typeof $osdkMetadata;
}

export const compileStoreDayLog: compileStoreDayLog = {
  apiName: 'compileStoreDayLog',
  type: 'action',
  unsanitizedApiName: 'compile-store-day-log',
  osdkMetadata: $osdkMetadata,
};
