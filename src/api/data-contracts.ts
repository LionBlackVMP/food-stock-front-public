/* eslint-disable */
/* tslint:disable */
/*
 * ---------------------------------------------------------------
 * ## THIS FILE WAS GENERATED VIA SWAGGER-TYPESCRIPT-API        ##
 * ##                                                           ##
 * ## AUTHOR: acacode                                           ##
 * ## SOURCE: https://github.com/acacode/swagger-typescript-api ##
 * ---------------------------------------------------------------
 */

export interface FlowcontrolInternalEntityModelsJSONReadinessResponse {
    code: number;
    data: FlowcontrolInternalEntityModelsReadiness;
    errors: FlowcontrolInternalEntityModelsResponseError[];
    message: string;
    total: number;
    uuid: string;
}

export interface FlowcontrolInternalEntityModelsReadiness {
    status: string;
}

export interface FlowcontrolInternalEntityModelsResponseError {
    field: string;
    message: string;
}
