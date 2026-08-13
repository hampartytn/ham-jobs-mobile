import type { ApiErrorDetails } from './types';

export class ApiClientError extends Error {
  readonly code: string;
  readonly status: number | null;

  constructor(details: ApiErrorDetails) {
    super(details.message);
    this.name = 'ApiClientError';
    this.code = details.code;
    this.status = details.status;
  }

  toJSON(): ApiErrorDetails {
    return {
      code: this.code,
      message: this.message,
      status: this.status,
    };
  }
}
