import { Router } from "express"
import { validateCPF, validateEmail } from "../services/validate.service"

const router = Router()

router.post("/cpf", (req, res) => {
  const { cpf } = req.body
  return res.json({ cpf, isValid: validateCPF(cpf) })
})

router.post("/email", (req, res) => {
  const { email } = req.body
  return res.json({ email, isValid: validateEmail(email) })
})

router.get("/cpf/:cpf", (req, res) => {
  const { cpf } = req.params
  return res.json({ cpf, isValid: validateCPF(cpf) })
})

router.get("/email/:email", (req, res) => {
  const { email } = req.params
  return res.json({ email, isValid: validateEmail(email) })
})

export default router
