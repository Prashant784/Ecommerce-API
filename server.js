const express = require("express")
const app = express()

const userRoutes = require("./routes/userRoutes")
const productRoutes = require("./routes/productRoutes")
const cartRoutes = require("./routes/cartRoutes")

app.use(express.json())

app.use("/users", userRoutes)
app.use("/products", productRoutes)
app.use("/cart", cartRoutes)

app.use((req, res) => {
  res.status(404).send("Page not found")
})

app.listen(4000, () => {
  console.log("🚀 E-Commerce API running at http://localhost:4000")
})
