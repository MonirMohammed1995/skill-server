import express, { NextFunction, Request, Response, Router } from 'express';
import { reviewController } from './review.controller';
import { auth as betterAuth } from '../../lib/auth';

const router = express.Router();

// User Role Enum
export enum UserRole {
    USER = "USER",
    ADMIN = "ADMIN"
}

// Fix Headers & Auth Middleware
const auth = (...roles: UserRole[]) => {
    return async (req: Request, res: Response, next: NextFunction) => {
        try {
            // FIX: req.headers ke standard Headers object-e convert kora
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

// Route Implementation
router.post(
    '/',
    auth(UserRole.USER), // Shudhu logged in USER review dite parbe
    reviewController.createReview
);

export const reviewRouter: Router = router;