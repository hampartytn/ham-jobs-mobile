import { environment } from '../../app/environment';
import { tokenStorage } from '../storage/tokenStorage';
import { ApiClientError } from './ApiClientError';
import type {
  HttpMethod,
  QueryParams,
  QueryValue,
  RequestOptions,
} from './types';

interface ApiClientDependencies {
  baseUrl: string;
  fetcher?: typeof fetch;
  getAccessToken?: () => Promise<string | null>;
}

const appendQueryValue = (
  searchParams: URLSearchParams,
  key: string,
  value: QueryValue,
) => {
  if (value === null || value === undefined) {
    return;
  }

  const values = Array.isArray(value) ? value : [value];
  values.forEach(item => searchParams.append(key, String(item)));
};

const createUrl = (baseUrl: string, path: string, params?: QueryParams) => {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const url = `${baseUrl.replace(/\/$/, '')}${normalizedPath}`;

  if (!params) {
    return url;
  }

  const searchParams = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) =>
    appendQueryValue(searchParams, key, value),
  );
  const query = searchParams.toString();

  return query ? `${url}?${query}` : url;
};

export class ApiClient {
  private readonly baseUrl: string;
  private readonly fetcher: typeof fetch;
  private readonly getAccessToken: () => Promise<string | null>;

  constructor({
    baseUrl,
    fetcher = fetch,
    getAccessToken = () => Promise.resolve(null),
  }: ApiClientDependencies) {
    this.baseUrl = baseUrl;
    this.fetcher = fetcher;
    this.getAccessToken = getAccessToken;
  }

  async request<TResponse, TBody = unknown>(
    method: HttpMethod,
    path: string,
    options: RequestOptions<TBody> = {},
  ): Promise<TResponse> {
    try {
      const accessToken = await this.getAccessToken();
      const headers = new Headers({ Accept: 'application/json' });

      if (options.body !== undefined) {
        headers.set('Content-Type', 'application/json');
      }
      if (accessToken) {
        headers.set('Authorization', `Bearer ${accessToken}`);
      }

      const response = await this.fetcher(
        createUrl(this.baseUrl, path, options.params),
        {
          body:
            options.body === undefined
              ? undefined
              : JSON.stringify(options.body),
          headers,
          method,
          signal: options.signal,
        },
      );
      const text = await response.text();
      const payload: unknown = text ? JSON.parse(text) : undefined;

      if (!response.ok) {
        throw new ApiClientError({
          code: 'HTTP_ERROR',
          message: `Request failed with status ${response.status}`,
          status: response.status,
        });
      }

      return payload as TResponse;
    } catch (error: unknown) {
      if (error instanceof ApiClientError) {
        throw error;
      }

      throw new ApiClientError({
        code: 'NETWORK_ERROR',
        message:
          error instanceof Error ? error.message : 'Network request failed',
        status: null,
      });
    }
  }
}

export const apiClient = new ApiClient({
  baseUrl: environment.apiBaseUrl,
  getAccessToken: () => tokenStorage.get('accessToken'),
});
