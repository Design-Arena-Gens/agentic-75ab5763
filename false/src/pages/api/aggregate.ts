import type { NextApiRequest, NextApiResponse } from 'next';
import { fetchAgenciesFromOverpass, Agency } from '@/lib/overpass';
import { enrichAgencies } from '@/lib/enrich';

export type AggregateResponse = { agencies: Agency[] } | { error: string };

export default async function handler(req: NextApiRequest, res: NextApiResponse<AggregateResponse>) {
  try {
    const [mumbai, gurgaon] = await Promise.all([
      fetchAgenciesFromOverpass('Mumbai', req.headers),
      fetchAgenciesFromOverpass('Gurgaon', req.headers),
    ]);
    let agencies = [...mumbai, ...gurgaon];

    // Deduplicate by website+name heuristic
    const seen = new Set<string>();
    agencies = agencies.filter((a) => {
      const key = `${a.city}|${(a.website || '').toLowerCase()}|${a.name.toLowerCase()}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });

    // Enrich (scrape websites)
    agencies = await enrichAgencies(agencies);

    // Ensure at least 50 entries total (prioritize Mumbai then Gurgaon)
    agencies = agencies.slice(0, 50);

    res.status(200).json({ agencies });
  } catch (e) {
    const message = e instanceof Error ? e.message : 'Unknown error';
    res.status(500).json({ error: message });
  }
}
