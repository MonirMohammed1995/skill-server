import express, { NextFunction, Request, Response, Router } from 'express';
import { bookingController } from './booking.controller';
import {auth as betterAuth} from '../../lib/auth';
import { success } from 'better-auth';

const router = express.Router();

declare global {
    namespace Express {
        interface Request {
            user?: {
                id: string;
                email: string;
                name: string;
                role: string;
                emailVerified: boolean;
            } 
        }
    }
}

const auth= (...roles: any)=>{
     return async (req: Request, res: Response, next: NextFunction) => {
        console.log(roles)
        // get user session
        const session = await betterAuth.api.getSession({
            headers: req.headers as any
        })
        if(!session){
            return res.status(401).json({
                success: false, 
                message: "Unauthorized"
            })
        }
        if(!session.user.emailVerified){
            return res.status(403).json({
                success: false, 
                message: "Email not verified"
            }) 
        }
        console.log(session);
     }
}

router.post('/', 
    auth("USER"), 
    bookingController.createBooking
);

export const bookingRouter:Router = router;