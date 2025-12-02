import { Router } from "express"
import cleanRouter from "./clean.router"
import validateRouter from "./validate.router"

const router = Router()

router.use("/clean", cleanRouter)
router.use("/validate", validateRouter)

export default router
