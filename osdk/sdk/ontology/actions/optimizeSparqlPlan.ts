import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace optimizeSparqlPlan {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    estimatedCost: {
      displayName: 'EstimatedCost';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    isCompliant: {
      displayName: 'IsCompliant';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    operatorCount: {
      displayName: 'OperatorCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    optimizedAt: {
      displayName: 'OptimizedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    queryText: {
      displayName: 'QueryText';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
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
   * Trigger the SPARQL optimizer to produce an algebraically optimized execution plan for a query.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly estimatedCost: ActionParam.PrimitiveType<'double'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCompliant?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly operatorCount: ActionParam.PrimitiveType<'integer'>;

    readonly optimizedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly queryText: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Trigger the SPARQL optimizer to produce an algebraically optimized execution plan for a query.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: optimizeSparqlPlan.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<optimizeSparqlPlan.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Trigger the SPARQL optimizer to produce an algebraically optimized execution plan for a query.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"double">} estimatedCost
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCompliant]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"integer">} operatorCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [optimizedAt]
 * @param {ActionParam.PrimitiveType<"string">} queryText
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface optimizeSparqlPlan extends ActionDefinition<optimizeSparqlPlan.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'optimizeSparqlPlan';
    description: 'Trigger the SPARQL optimizer to produce an algebraically optimized execution plan for a query.';
    displayName: 'Optimize SPARQL Plan';
    modifiedEntities: {
      SparqlQueryPlan: {
        created: true;
        modified: false;
      };
    };
    parameters: optimizeSparqlPlan.ParamsDefinition;
    rid: 'ri.action.optimize-sparql-plan';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'optimize-sparql-plan';

    signatures: optimizeSparqlPlan.Signatures;
  };
  apiName: 'optimizeSparqlPlan';
  type: 'action';
  unsanitizedApiName: 'optimize-sparql-plan';
  osdkMetadata: typeof $osdkMetadata;
}

export const optimizeSparqlPlan: optimizeSparqlPlan = {
  apiName: 'optimizeSparqlPlan',
  type: 'action',
  unsanitizedApiName: 'optimize-sparql-plan',
  osdkMetadata: $osdkMetadata,
};
