import express, { Application } from 'express';
import cors from 'cors';
import { bookingRouter } from './modules/booking/booking.route';
import { toNodeHandler } from 'better-auth/node';
import { auth } from './lib/auth';
import { tutorProfileRouter } from './modules/tutorProfile/tutorProfile.route';
import { reviewRouter } from './modules/review/review.route';


const app: Application = express();
app.all("/api/auth/*splat", toNodeHandler(auth));

app.use(cors({
    origin: process.env.API_URL || "http://localhost:3000",
    credentials: true
  }
));
app.use(express.json());

app.use("/api/bookings", bookingRouter);
app.use("/api/tutor-profiles", tutorProfileRouter);
app.use("/api/reviews", reviewRouter);


app.get('/', (req, res) => {
  res.send('Hello, World!');
});

export default app;