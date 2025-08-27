import { catchError } from '@utils';
import { Router } from 'express';
import { trustpilotController } from '@controllers';

export const trustpilotRouter = Router();

trustpilotRouter.get('/reviews', catchError(trustpilotController));
