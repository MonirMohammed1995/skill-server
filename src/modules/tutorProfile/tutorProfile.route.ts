import express, { NextFunction, Request, Response, Router } from 'express';
import { tutorProfileController } from './tutorProfile.controller';
import { auth as betterAuth } from '../../lib/auth';

// User Role Enum
export enum UserRole {
    USER = "USER",
    ADMIN = "ADMIN"
}

const router = express.Router();

// Auth Middleware with Headers Fix
const auth = (...roles: UserRole[]) => {
    return async (req: Request, res: Response, next: NextFunction) => {
        try {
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

// Route: Only logged in users can create a tutor profile
router.post(
    '/',
    auth(UserRole.USER), 
    tutorProfileController.createTutorProfile
);

export const tutorProfileRouter: Router = router;