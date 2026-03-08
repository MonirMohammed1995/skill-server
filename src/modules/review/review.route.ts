import express, { Router } from 'express'
import { reviewController } from './review.controller';

const router = express.Router();

router.post('/api/reviews',
    reviewController.createReview
)

export const reviewRouter:Router = router;