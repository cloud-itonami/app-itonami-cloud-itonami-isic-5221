import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace settleCarrierBooking {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bookingRef: {
      displayName: 'BookingRef';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    carrierName: {
      displayName: 'CarrierName';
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
    reconciledAmount: {
      displayName: 'ReconciledAmount';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    serviceType: {
      displayName: 'ServiceType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    settledAt: {
      displayName: 'SettledAt';
      multiplicity: false;
      nullable: true;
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
   * Mark a carrier booking as financially settled, recording the reconciled amount and settlement timestamp.
   */
  export interface Params {
    readonly bookingRef: ActionParam.PrimitiveType<'string'>;

    readonly carrierName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly reconciledAmount?: ActionParam.PrimitiveType<'double'> | null;

    readonly serviceType: ActionParam.PrimitiveType<'string'>;

    readonly settledAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a carrier booking as financially settled, recording the reconciled amount and settlement timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: settleCarrierBooking.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<settleCarrierBooking.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a carrier booking as financially settled, recording the reconciled amount and settlement timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} bookingRef
 * @param {ActionParam.PrimitiveType<"string">} carrierName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [reconciledAmount]
 * @param {ActionParam.PrimitiveType<"string">} serviceType
 * @param {ActionParam.PrimitiveType<"timestamp">} [settledAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface settleCarrierBooking extends ActionDefinition<settleCarrierBooking.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'settleCarrierBooking';
    description: 'Mark a carrier booking as financially settled, recording the reconciled amount and settlement timestamp.';
    displayName: 'Settle Carrier Booking';
    modifiedEntities: {
      CarrierBooking: {
        created: true;
        modified: false;
      };
    };
    parameters: settleCarrierBooking.ParamsDefinition;
    rid: 'ri.action.settle-carrier-booking';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'settle-carrier-booking';

    signatures: settleCarrierBooking.Signatures;
  };
  apiName: 'settleCarrierBooking';
  type: 'action';
  unsanitizedApiName: 'settle-carrier-booking';
  osdkMetadata: typeof $osdkMetadata;
}

export const settleCarrierBooking: settleCarrierBooking = {
  apiName: 'settleCarrierBooking',
  type: 'action',
  unsanitizedApiName: 'settle-carrier-booking',
  osdkMetadata: $osdkMetadata,
};
