import { catchError } from '@utils';
import { Router } from 'express';
import {
  retrieveTrustpilotReviews,
  retrieveTrustpilotReviewsSummary,
} from '@controllers';

export const trustpilotRouter = Router();

trustpilotRouter.get('/reviews', catchError(retrieveTrustpilotReviews));
trustpilotRouter.get(
  '/reviews/summary',
  catchError(retrieveTrustpilotReviewsSummary),
);
