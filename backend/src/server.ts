import express, { Request, Response } from "express";
import cors from "cors";
import authRoutes from "./routes/auth.routes";
import itineraryRoutes from "./routes/itinerary.routes";
import db from  "./database/db";



const app = express();
const PORT = 3000;

// middleware
app.use(cors());
app.use(express.json());

// routes
app.use("/api/auth", authRoutes);
app.use("/api/itineraries", itineraryRoutes);

app.get("/", (req: Request, res: Response) => {
  res.send("Smart Travel Itinerary Planner API is running");
});

app.get("/db-test", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT 1 + 1 AS result");
    res.json({
      message: "Database connected successfully",
      result: rows,
    });
  } catch (error) {
    res.status(500).json({
      message: "Database connection failed",
      error,
    });
  }
});

// start server (ALWAYS LAST)
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
