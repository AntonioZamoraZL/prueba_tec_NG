import { Request, Response } from "express"
import User from "../models/User.model"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

export class UserController {
  // Registro (solo para admin)
  static async create(req: Request, res: Response) {
    try {
      const { name, password, role } = req.body
      const hashed = await bcrypt.hash(password, 10)
      const user = await User.create({ name, password: hashed, role })
      res.json(user)
    } catch (error) {
      res.status(500).json({ message: "Error al crear usuario", error })
    }
  }

  // Login
  static async login(req: Request, res: Response) {
    try {
        
      const { name, password } = req.body
      
      const user = await User.findOne({ where: { name } })
      if (!user) return res.status(404).json({ message: "Usuario no encontrado" })
      const valid = await bcrypt.compare(password, user.password)
      if (!valid) return res.status(401).json({ message: "Contraseña incorrecta" })
      const token = jwt.sign(
        { id: user.id, role: user.role },
        process.env.JWT_SECRET as string,
        { expiresIn: "1h" }
      )
      
      res.json({ token, name: user.name, role: user.role })
    } catch (error) {
      res.status(500).json({ message: "Error en login", error })
      
    }
  }

  // Listar usuarios (solo admin)
  static async getAll(req: Request, res: Response) {
    try {
      const users = await User.findAll()
      res.json(users)
    } catch (error) {
      res.status(500).json({ message: "Error al obtener usuarios", error })
    }
  }
    // Obtener un usuario por ID (solo admin)
  static async getById(req: Request, res: Response) {
    try {
      const user = await User.findByPk(req.params.id)
      if (!user) return res.status(404).json({ message: "Usuario no encontrado" })
      res.json(user)
    } catch (error) {
      res.status(500).json({ message: "Error al obtener usuario", error })
    }
  }

  // Actualizar usuario (solo admin)
  static async update(req: Request, res: Response) {
    try {
      const { name, role } = req.body
      const user = await User.findByPk(req.params.id)
      if (!user) return res.status(404).json({ message: "Usuario no encontrado" })
      user.name = name ?? user.name
      user.role = role ?? user.role
      await user.save()
      res.json(user)
    } catch (error) {
      res.status(500).json({ message: "Error al actualizar usuario", error })
    }
  }

  // Eliminar usuario (solo admin)
  static async delete(req: Request, res: Response) {
    try {
      const user = await User.findByPk(req.params.id)
      if (!user) return res.status(404).json({ message: "Usuario no encontrado" })
      await user.destroy()
      res.json({ message: "Usuario eliminado" })
    } catch (error) {
      res.status(500).json({ message: "Error al eliminar usuario", error })
    }
  }
}
