export interface YahooChartPrice {
  price: number;
  prevClose: number | null;
  changePercent: number | null;
}

interface YahooChartMeta {
  regularMarketPrice?: number;
  chartPreviousClose?: number;
  previousClose?: number;
  regularMarketChangePercent?: number;
}

interface YahooChartResponse {
  chart?: {
    error?: { description?: string } | null;
    result?: Array<{ meta?: YahooChartMeta }>;
  };
}

export async function fetchYahooChartPrice(
  ticker: string,
  hosts: string[],
  userAgent: string,
  signal?: AbortSignal,
): Promise<YahooChartPrice> {
  let lastError: Error | null = null;

  for (const host of hosts) {
    try {
      const response = await fetch(
        `https://${host}/v8/finance/chart/${encodeURIComponent(ticker)}?interval=1m&range=1d`,
        {
          headers: {
            Accept: 'application/json',
            'User-Agent': userAgent,
          },
          signal,
        },
      );
      if (!response.ok) {
        throw new Error(`Yahoo chart API returned ${response.status}`);
      }

      const body = await response.json() as YahooChartResponse;
      const chartError = body.chart?.error?.description;
      if (chartError) throw new Error(chartError);

      const meta = body.chart?.result?.[0]?.meta;
      if (!meta) throw new Error(`Yahoo chart API returned no quote metadata for ${ticker}`);

      const price = typeof meta.regularMarketPrice === 'number' ? meta.regularMarketPrice : null;
      if (price == null) throw new Error(`Yahoo chart API returned no live price for ${ticker}`);

      const prevCloseRaw = meta.chartPreviousClose ?? meta.previousClose;
      const prevClose = typeof prevCloseRaw === 'number' ? prevCloseRaw : null;
      const changePercent = typeof meta.regularMarketChangePercent === 'number'
        ? Math.round(meta.regularMarketChangePercent * 100) / 100
        : null;

      return { price, prevClose, changePercent };
    } catch (err) {
      if (signal?.aborted) throw new Error('Aborted');
      lastError = err instanceof Error ? err : new Error(String(err));
    }
  }

  throw lastError ?? new Error(`Yahoo chart API returned no live price for ${ticker}`);
}
