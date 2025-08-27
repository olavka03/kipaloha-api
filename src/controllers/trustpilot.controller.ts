import { getTrustpilotReviews } from '@services';
import { Request, Response } from 'express';

export async function trustpilotController(req: Request, res: Response) {
  const language = (req.query.language ?? 'en') as string;
  const page = +(req.query.page ?? 1);
  const perPage = +(req.query.perPage ?? 100);

  const reviews = await getTrustpilotReviews(language, page, perPage);

  res.json({ reviews });
}
