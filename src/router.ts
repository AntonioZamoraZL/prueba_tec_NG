import { Router } from "express"
import { UserController }  from "./controllers/UserControllers"
import { auth, isAdmin } from "./middlewares/middleware"

const router = Router();

// Rutas públicas
router.post("/login", UserController.login)

// Rutas protegidas
router.post("/login", UserController.login)
router.post("/users", auth, isAdmin, UserController.create)
router.get("/users", auth, isAdmin, UserController.getAll)
router.get("/users/:id", auth, isAdmin, UserController.getById)
router.put("/users/:id", auth, isAdmin, UserController.update)
router.delete("/users/:id", auth, isAdmin, UserController.delete)

export default router;
