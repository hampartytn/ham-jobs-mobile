import { ApiClient } from './apiClient';
import { ApiClientError } from './ApiClientError';
import { createHttp } from './http';

const createResponse = (body: unknown, status = 200): Response =>
  ({
    ok: status >= 200 && status < 300,
    status,
    text: () => Promise.resolve(JSON.stringify(body)),
  }) as Response;

describe('http', () => {
  test('adds query parameters and the centralized authorization header', async () => {
    const fetcher = jest.fn(
      (
        _input: Parameters<typeof fetch>[0],
        _init?: Parameters<typeof fetch>[1],
      ) => Promise.resolve(createResponse({ id: 'language-1' })),
    );
    const client = new ApiClient({
      baseUrl: 'http://mock.ham.test/api',
      fetcher,
      getAccessToken: () => Promise.resolve('access-token'),
    });
    const subject = createHttp(client);

    await subject.get<{ id: string }>('/reference/languages', {
      active: true,
      page: 2,
    });

    expect(fetcher).toHaveBeenCalledTimes(1);
    const [url, request] = fetcher.mock.calls[0];
    const headers = request?.headers as Headers;

    expect(url).toBe(
      'http://mock.ham.test/api/reference/languages?active=true&page=2',
    );
    expect(request?.method).toBe('GET');
    expect(headers.get('Authorization')).toBe('Bearer access-token');
  });

  test('normalizes unsuccessful responses', async () => {
    const client = new ApiClient({
      baseUrl: 'http://mock.ham.test/api',
      fetcher: () =>
        Promise.resolve(createResponse({ message: 'Unavailable' }, 503)),
    });

    await expect(createHttp(client).get('/reference/states')).rejects.toEqual(
      new ApiClientError({
        code: 'HTTP_ERROR',
        message: 'Request failed with status 503',
        status: 503,
      }),
    );
  });
});
