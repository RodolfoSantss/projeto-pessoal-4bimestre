import { Router } from "express"
import { cleanName, cleanAddress } from "../services/clean.service"

const router = Router()

router.post("/name", (req, res) => {
  const { name } = req.body
  return res.json({ original: name, cleaned: cleanName(name) })
})

router.post("/address", (req, res) => {
  const { address } = req.body
  return res.json({ original: address, cleaned: cleanAddress(address) })
})

router.get("/name/:name", (req, res) => {
  const name = req.params.name
  return res.json({ original: name, cleaned: cleanName(name) })
})

router.get("/address/:address", (req, res) => {
  const address = req.params.address
  return res.json({ original: address, cleaned: cleanAddress(address) })
})

export default router
