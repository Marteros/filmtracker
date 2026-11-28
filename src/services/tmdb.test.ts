import { afterEach, describe, expect, it, vi } from 'vitest';
import { getDiscoveryMovies } from './tmdb';

afterEach(() => vi.unstubAllGlobals());

describe('getDiscoveryMovies', () => {
  it('loads the upcoming feed for the Netherlands with Dutch titles', async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ results: [{ id: 1, title: 'Aankomende film' }] }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }),
    );
    vi.stubGlobal('fetch', fetchMock);

    await getDiscoveryMovies('upcoming', new AbortController().signal);

    const requestUrl = new URL(fetchMock.mock.calls[0][0]);
    expect(requestUrl.pathname).toBe('/3/movie/upcoming');
    expect(requestUrl.searchParams.get('language')).toBe('nl');
    expect(requestUrl.searchParams.get('region')).toBe('NL');
  });
});
