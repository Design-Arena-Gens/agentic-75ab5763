import type { NextApiRequest, NextApiResponse } from 'next';
import { toCsv, toXlsxBuffer } from '@/lib/serialize';
import { AggregateResponse } from './aggregate';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    const format = (req.query.format as string) || 'xlsx';
    const baseUrl = `${req.headers['x-forwarded-proto'] || 'http'}://${req.headers.host}`;
    const resp = await fetch(`${baseUrl}/api/aggregate`, { headers: { 'User-Agent': req.headers['user-agent'] || '' } });
    const data = (await resp.json()) as AggregateResponse;
    if (!('agencies' in data)) {
      res.status(500).json(data);
      return;
    }
    const agencies = data.agencies;

    if (format === 'csv') {
      const csv = toCsv(agencies);
      res.setHeader('Content-Type', 'text/csv');
      res.setHeader('Content-Disposition', 'attachment; filename="agencies.csv"');
      res.send(csv);
      return;
    }

    const buf = toXlsxBuffer(agencies);
    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.setHeader('Content-Disposition', 'attachment; filename="agencies.xlsx"');
    res.send(Buffer.from(buf));
  } catch (e) {
    const message = e instanceof Error ? e.message : 'Unknown error';
    res.status(500).json({ error: message });
  }
}
