// index.js
import express from "express";
import medicineRoutes from "./routes/medicineRoute.js";

const app = express();
app.use(express.json());
console.log("routes loaded");

// Routes
app.use("/medicines", medicineRoutes);
console.log("Medicine routes loaded");

app.get("/ping", (req, res) => {
  res.json({ message: "pong" });
});

app.listen(3000, () => {
  console.log("🚀 Server running on http://localhost:3000");
});
