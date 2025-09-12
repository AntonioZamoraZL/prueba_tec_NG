import { Request, Response, NextFunction } from "express"
import jwt from "jsonwebtoken"

export interface AuthRequest extends Request {
  user?: any
}

export const auth = (req: AuthRequest, res: Response, next: NextFunction) => {
  const token = req.headers["authorization"]
  if (!token) return res.status(401).json({ message: "Token requerido" })

  try {
    const decoded = jwt.verify(token.split(" ")[1], process.env.JWT_SECRET as string);
    req.user = decoded
    next()
  } catch {
    res.status(403).json({ message: "Token invalido" })
  }
};

export const isAdmin = (req: AuthRequest, res: Response, next: NextFunction) => {
  if (req.user?.role !== "admin") {
    return res.status(403).json({ message: "Solo accesible para administradores" })
  }
  next()
}
