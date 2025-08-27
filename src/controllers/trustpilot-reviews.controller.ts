import { getTrustpilotReviews, getTrustpilotReviewsSummary } from '@services';
import { Request, Response } from 'express';

export async function retrieveTrustpilotReviews(req: Request, res: Response) {
  const language = (req.query.language ?? 'en') as string;
  const page = +(req.query.page ?? 1);
  const perPage = +(req.query.perPage ?? 100);

  const reviewsData = await getTrustpilotReviews(language, page, perPage);

  res.json(reviewsData);
}

export async function retrieveTrustpilotReviewsSummary(
  _req: Request,
  res: Response,
) {
  const summary = await getTrustpilotReviewsSummary();
  res.json({ summary });
}
