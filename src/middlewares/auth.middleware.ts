import { Request, Response, NextFunction } from "express";
import { verifyToken } from "../lib/auth";

export const auth = (...roles: string[]) => {
  return (req: any, res: Response, next: NextFunction) => {
    try {
      const token = req.headers.authorization;

      if (!token) {
        return res.status(401).json({ message: "Unauthorized" });
      }

      const decoded: any = verifyToken(token);

      if (roles.length && !roles.includes(decoded.role)) {
        return res.status(403).json({ message: "Forbidden" });
      }

      req.user = decoded;
      next();
    } catch (error) {
      res.status(401).json({ message: "Invalid token" });
    }
  };
};