import express from "express"
import helmet from "helmet"
import routes from "./routes"

const app = express()
app.use(express.json())
app.use(helmet())

app.get("/", (req, res) => {
  res.send("API ONLINE ✔ | Use /status para ver detalhes.")
})

app.get("/status", (req, res) => {
  res.json({
    status: "online",
    message: "TaskCleaner API funcionando!",
    version: "1.0.2"
  })
})

app.use("/api", routes)

export default app
