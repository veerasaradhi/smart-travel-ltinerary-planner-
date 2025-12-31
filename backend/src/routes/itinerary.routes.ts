import { Router } from "express";
import {
  getAllItineraries,
  getItineraryById,
  createItinerary,
  updateItinerary,
  deleteItinerary,
} from "../controllers/itinerary.controller";
import { authenticateToken } from "../middleware/auth.middleware";

const router = Router();

// All itinerary routes require authentication
router.get("/", authenticateToken, getAllItineraries);
router.get("/:id", authenticateToken, getItineraryById);
router.post("/", authenticateToken, createItinerary);
router.put("/:id", authenticateToken, updateItinerary);
router.delete("/:id", authenticateToken, deleteItinerary);

export default router;

