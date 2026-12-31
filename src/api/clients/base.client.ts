import { APIRequestContext, APIResponse } from '@playwright/test';
import { logger } from '@utils/logger';

export interface RequestOptions {
  headers?: Record<string, string>;
  params?: Record<string, string | number | boolean>;
  data?: unknown;
}

export class BaseApiClient {
  protected readonly request: APIRequestContext;

  constructor(request: APIRequestContext) {
    this.request = request;
  }

  async get(path: string, options?: RequestOptions): Promise<APIResponse> {
    logger.debug(`GET ${path}`, options?.params);
    return this.request.get(path, {
      headers: options?.headers,
      params: options?.params,
    });
  }

  async post(path: string, options?: RequestOptions): Promise<APIResponse> {
    logger.debug(`POST ${path}`, options?.data);
    return this.request.post(path, {
      headers: options?.headers,
      params: options?.params,
      data: options?.data,
    });
  }

  async put(path: string, options?: RequestOptions): Promise<APIResponse> {
    logger.debug(`PUT ${path}`, options?.data);
    return this.request.put(path, {
      headers: options?.headers,
      params: options?.params,
      data: options?.data,
    });
  }

  async patch(path: string, options?: RequestOptions): Promise<APIResponse> {
    logger.debug(`PATCH ${path}`, options?.data);
    return this.request.patch(path, {
      headers: options?.headers,
      params: options?.params,
      data: options?.data,
    });
  }

  async delete(path: string, options?: RequestOptions): Promise<APIResponse> {
    logger.debug(`DELETE ${path}`, options?.params);
    return this.request.delete(path, {
      headers: options?.headers,
      params: options?.params,
    });
  }
}
