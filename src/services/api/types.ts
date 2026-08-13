export type HttpMethod = 'DELETE' | 'GET' | 'PATCH' | 'POST';

type QueryPrimitive = boolean | number | string;

export type QueryValue =
  QueryPrimitive | readonly QueryPrimitive[] | null | undefined;

export type QueryParams = Readonly<Record<string, QueryValue>>;

export interface RequestOptions<TBody = unknown> {
  body?: TBody;
  params?: QueryParams;
  signal?: AbortSignal;
}

export interface ApiErrorDetails {
  code: string;
  message: string;
  status: number | null;
}
