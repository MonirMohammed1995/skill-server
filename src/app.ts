import express, { Application } from 'express';
import cors from 'cors';
import { bookingRouter } from './modules/booking/booking.route';


const app: Application = express();

app.use(cors());
app.use(express.json());

app.use("/bookings", bookingRouter);

app.get('/', (req, res) => {
  res.send('Hello, World!');
});

export default app;