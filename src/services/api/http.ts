import { apiClient, type ApiClient } from './apiClient';
import type { QueryParams, RequestOptions } from './types';

export interface HttpClient {
  delete<TResponse>(
    path: string,
    options?: Omit<RequestOptions, 'body'>,
  ): Promise<TResponse>;
  get<TResponse>(path: string, params?: QueryParams): Promise<TResponse>;
  patch<TResponse, TBody = unknown>(
    path: string,
    body?: TBody,
  ): Promise<TResponse>;
  post<TResponse, TBody = unknown>(
    path: string,
    body?: TBody,
  ): Promise<TResponse>;
}

export const createHttp = (client: ApiClient): HttpClient => ({
  delete: (path, options) => client.request('DELETE', path, options),
  get: (path, params) => client.request('GET', path, { params }),
  patch: (path, body) => client.request('PATCH', path, { body }),
  post: (path, body) => client.request('POST', path, { body }),
});

export const http = createHttp(apiClient);
