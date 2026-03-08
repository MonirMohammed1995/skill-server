import express, { Router } from 'express';
import { bookingController } from './booking.controller';

const router = express.Router();

router.post('/api/bookings', 
    bookingController.createBooking
);

export const bookingRouter:Router = router;