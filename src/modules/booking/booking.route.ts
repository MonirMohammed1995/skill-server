import express, { Router } from 'express';
import { bookingController } from './booking.controller';

const router = express.Router();

router.post('/', 
    bookingController.createBooking
);

export const bookingRouter:Router = router;