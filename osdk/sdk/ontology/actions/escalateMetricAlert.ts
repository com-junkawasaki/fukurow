import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace escalateMetricAlert {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    collectedAt: {
      displayName: 'CollectedAt';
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
    isAlerting: {
      displayName: 'IsAlerting';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    metricName: {
      displayName: 'MetricName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    metricValue: {
      displayName: 'MetricValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    unit: {
      displayName: 'Unit';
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
   * Mark an observability metric as alerting when it exceeds configured thresholds.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly collectedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAlerting?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly metricName: ActionParam.PrimitiveType<'string'>;

    readonly metricValue: ActionParam.PrimitiveType<'double'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly unit: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark an observability metric as alerting when it exceeds configured thresholds.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: escalateMetricAlert.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<escalateMetricAlert.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark an observability metric as alerting when it exceeds configured thresholds.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [collectedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAlerting]
 * @param {ActionParam.PrimitiveType<"string">} metricName
 * @param {ActionParam.PrimitiveType<"double">} metricValue
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} unit
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface escalateMetricAlert extends ActionDefinition<escalateMetricAlert.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'escalateMetricAlert';
    description: 'Mark an observability metric as alerting when it exceeds configured thresholds.';
    displayName: 'Escalate Metric Alert';
    modifiedEntities: {
      ObservabilityMetric: {
        created: true;
        modified: false;
      };
    };
    parameters: escalateMetricAlert.ParamsDefinition;
    rid: 'ri.action.escalate-metric-alert';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'escalate-metric-alert';

    signatures: escalateMetricAlert.Signatures;
  };
  apiName: 'escalateMetricAlert';
  type: 'action';
  unsanitizedApiName: 'escalate-metric-alert';
  osdkMetadata: typeof $osdkMetadata;
}

export const escalateMetricAlert: escalateMetricAlert = {
  apiName: 'escalateMetricAlert',
  type: 'action',
  unsanitizedApiName: 'escalate-metric-alert',
  osdkMetadata: $osdkMetadata,
};
