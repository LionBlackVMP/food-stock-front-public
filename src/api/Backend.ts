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

import {FlowcontrolInternalEntityModelsJSONReadinessResponse} from './data-contracts';
import {HttpClient, RequestParams} from './http-client';

export class Backend<SecurityDataType = unknown> extends HttpClient<SecurityDataType> {
    /**
     * @description Эндпоинт для теста
     *
     * @tags Test
     * @name ApiV1TestList
     * @summary Эндпоинт для поиска регионов по полигону
     * @request GET:/backend/api/v1/test
     */
    apiV1TestList = (params: RequestParams = {}) =>
        this.request<FlowcontrolInternalEntityModelsJSONReadinessResponse, any>({
            path: `/backend/api/v1/test`,
            method: 'GET',
            format: 'json',
            ...params,
        });
}
