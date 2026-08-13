import type { BaseQueryFn } from '@reduxjs/toolkit/query';

import {
  ApiClientError,
  http,
  type ApiErrorDetails,
  type HttpMethod,
  type QueryParams,
} from '../services/api';

export interface ApiRequest {
  body?: unknown;
  method: HttpMethod;
  params?: QueryParams;
  path: string;
}

export const sharedHttpBaseQuery: BaseQueryFn<
  ApiRequest,
  unknown,
  ApiErrorDetails
> = async ({ body, method, params, path }) => {
  try {
    switch (method) {
      case 'GET':
        return { data: await http.get(path, params) };
      case 'POST':
        return { data: await http.post(path, body) };
      case 'PATCH':
        return { data: await http.patch(path, body) };
      case 'DELETE':
        return { data: await http.delete(path, { params }) };
    }
  } catch (error: unknown) {
    const normalizedError =
      error instanceof ApiClientError
        ? error.toJSON()
        : {
            code: 'UNKNOWN_ERROR',
            message: 'An unexpected request error occurred',
            status: null,
          };

    return { error: normalizedError };
  }
};
