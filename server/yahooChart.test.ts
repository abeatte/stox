import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fetchYahooChartPrice } from './yahooChart.js';

const mockFetch = vi.fn();

describe('fetchYahooChartPrice', () => {
  beforeEach(() => {
    mockFetch.mockReset();
    vi.stubGlobal('fetch', mockFetch);
  });

  it('returns normalized live price metadata', async () => {
    mockFetch.mockResolvedValue({
      ok: true,
      json: async () => ({
        chart: {
          result: [{
            meta: {
              regularMarketPrice: 343.795,
              chartPreviousClose: 340.695,
              regularMarketChangePercent: -0.542,
            },
          }],
        },
      }),
    });

    await expect(fetchYahooChartPrice('AAPL', ['query1.test'], 'test-agent')).resolves.toEqual({
      price: 343.795,
      prevClose: 340.695,
      changePercent: -0.54,
      nextEarningsDate: null,
    });
  });

  it('tries the next host after a 429 response', async () => {
    mockFetch
      .mockResolvedValueOnce({ ok: false, status: 429 })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          chart: {
            result: [{
              meta: {
                regularMarketPrice: 343.81,
                previousClose: 342,
              },
            }],
          },
        }),
      });

    await expect(
      fetchYahooChartPrice('AAPL', ['query1.test', 'query2.test'], 'test-agent'),
    ).resolves.toEqual({
      price: 343.81,
      prevClose: 342,
      changePercent: null,
      nextEarningsDate: null,
    });
    expect(mockFetch).toHaveBeenCalledTimes(2);
  });

  it('throws when both hosts fail', async () => {
    mockFetch.mockResolvedValue({ ok: false, status: 503 });

    await expect(
      fetchYahooChartPrice('AAPL', ['query1.test', 'query2.test'], 'test-agent'),
    ).rejects.toThrow('Yahoo chart API returned 503');
  });

  it('throws on malformed chart payloads', async () => {
    mockFetch.mockResolvedValue({
      ok: true,
      json: async () => ({ chart: { result: [] } }),
    });

    await expect(
      fetchYahooChartPrice('AAPL', ['query1.test'], 'test-agent'),
    ).rejects.toThrow('Yahoo chart API returned no quote metadata');
  });

  it('returns an abort error instead of attempting another host', async () => {
    const controller = new AbortController();
    controller.abort();
    mockFetch.mockRejectedValue(new DOMException('The operation was aborted', 'AbortError'));

    await expect(
      fetchYahooChartPrice('AAPL', ['query1.test', 'query2.test'], 'test-agent', controller.signal),
    ).rejects.toThrow('Aborted');
  });
});
