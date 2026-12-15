import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace renewTerminalCertification {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bayCount: {
      displayName: 'BayCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dailyCapacity: {
      displayName: 'DailyCapacity';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    safetyCertExpiry: {
      displayName: 'SafetyCertExpiry';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    terminalCode: {
      displayName: 'TerminalCode';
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
   * Update the safety certification expiry date for a bus terminal following a successful audit.
   */
  export interface Params {
    readonly bayCount: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dailyCapacity: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly safetyCertExpiry?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly terminalCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Update the safety certification expiry date for a bus terminal following a successful audit.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: renewTerminalCertification.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<renewTerminalCertification.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Update the safety certification expiry date for a bus terminal following a successful audit.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} bayCount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} dailyCapacity
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [safetyCertExpiry]
 * @param {ActionParam.PrimitiveType<"string">} terminalCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface renewTerminalCertification extends ActionDefinition<renewTerminalCertification.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'renewTerminalCertification';
    description: 'Update the safety certification expiry date for a bus terminal following a successful audit.';
    displayName: 'Renew Terminal Certification';
    modifiedEntities: {
      BusTerminal: {
        created: true;
        modified: false;
      };
    };
    parameters: renewTerminalCertification.ParamsDefinition;
    rid: 'ri.action.renew-terminal-certification';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'renew-terminal-certification';

    signatures: renewTerminalCertification.Signatures;
  };
  apiName: 'renewTerminalCertification';
  type: 'action';
  unsanitizedApiName: 'renew-terminal-certification';
  osdkMetadata: typeof $osdkMetadata;
}

export const renewTerminalCertification: renewTerminalCertification = {
  apiName: 'renewTerminalCertification',
  type: 'action',
  unsanitizedApiName: 'renew-terminal-certification',
  osdkMetadata: $osdkMetadata,
};
