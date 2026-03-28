import express, { NextFunction, Request, Response, Router } from 'express';
import { bookingController } from './booking.controller';
import { auth as betterAuth } from '../../lib/auth';

export enum UserRole {
    USER = "USER",
    ADMIN = "ADMIN"
}

// Global scope-e Express Request extend kora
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

const router = express.Router();

const auth = (...roles: UserRole[]) => {
    return async (req: Request, res: Response, next: NextFunction) => {
        try {
            // Standard Web Headers object-e conversion
            const webHeaders = new Headers();
            Object.entries(req.headers).forEach(([key, value]) => {
                if (Array.isArray(value)) {
                    value.forEach(v => webHeaders.append(key, v));
                } else if (value) {
                    webHeaders.set(key, value);
                }
            });

            const session = await betterAuth.api.getSession({
                headers: webHeaders 
            });

            if (!session) {
                return res.status(401).json({ success: false, message: "Unauthorized" });
            }

            // Session data request object-e set kora
            req.user = {
                id: session.user.id,
                email: session.user.email,
                name: session.user.name,
                role: session.user.role as string,
                emailVerified: session.user.emailVerified
            };

            if (roles.length > 0 && !roles.includes(req.user.role as UserRole)) {
                return res.status(403).json({ success: false, message: "Forbidden" });
            }

            next();
        } catch (error) {
            return res.status(500).json({ success: false, message: "Authentication Error" });
        }
    };
};

router.post('/', auth(UserRole.USER), bookingController.createBooking);

export const bookingRouter: Router = router;