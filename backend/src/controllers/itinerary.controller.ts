import { Request, Response } from "express";
import db from "../database/db";

export const getAllItineraries = async (req: Request, res: Response) => {
  try {
    const [itineraries] = await db.query(
      `SELECT i.id, i.title, i.description, i.destination, 
       i.start_date as startDate, i.end_date as endDate,
       i.created_at as createdAt, i.updated_at as updatedAt,
       JSON_ARRAYAGG(
         CASE 
           WHEN a.id IS NOT NULL THEN
             JSON_OBJECT(
               'id', a.id,
               'name', a.name,
               'description', a.description,
               'startTime', a.start_time,
               'endTime', a.end_time,
               'location', a.location,
               'cost', a.cost,
               'notes', a.notes
             )
           ELSE NULL
         END
       ) as activities
       FROM itineraries i
       LEFT JOIN activities a ON i.id = a.itinerary_id
       GROUP BY i.id, i.title, i.description, i.destination, i.start_date, i.end_date, i.created_at, i.updated_at
       ORDER BY i.created_at DESC`
    );

    // Parse JSON activities for each itinerary
    const parsedItineraries = (itineraries as any[]).map((itinerary: any) => ({
      id: itinerary.id,
      title: itinerary.title,
      description: itinerary.description,
      destination: itinerary.destination,
      startDate: itinerary.startDate,
      endDate: itinerary.endDate,
      createdAt: itinerary.createdAt,
      updatedAt: itinerary.updatedAt,
      activities: itinerary.activities && itinerary.activities[0] && itinerary.activities[0].id
        ? itinerary.activities.filter((a: any) => a !== null)
        : []
    }));

    res.json(parsedItineraries);
  } catch (error) {
    console.error("Error fetching itineraries:", error);
    res.status(500).json({
      message: "Error fetching itineraries",
      error,
    });
  }
};

export const getItineraryById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const [itineraries] = await db.query(
      `SELECT i.id, i.title, i.description, i.destination, 
       i.start_date as startDate, i.end_date as endDate,
       i.created_at as createdAt, i.updated_at as updatedAt,
       JSON_ARRAYAGG(
         CASE 
           WHEN a.id IS NOT NULL THEN
             JSON_OBJECT(
               'id', a.id,
               'name', a.name,
               'description', a.description,
               'startTime', a.start_time,
               'endTime', a.end_time,
               'location', a.location,
               'cost', a.cost,
               'notes', a.notes
             )
           ELSE NULL
         END
       ) as activities
       FROM itineraries i
       LEFT JOIN activities a ON i.id = a.itinerary_id
       WHERE i.id = ?
       GROUP BY i.id, i.title, i.description, i.destination, i.start_date, i.end_date, i.created_at, i.updated_at`,
      [id]
    );

    const itineraryList = itineraries as any[];
    if (itineraryList.length === 0) {
      return res.status(404).json({
        message: "Itinerary not found",
      });
    }

    const itinerary = itineraryList[0];
    const parsedItinerary = {
      id: itinerary.id,
      title: itinerary.title,
      description: itinerary.description,
      destination: itinerary.destination,
      startDate: itinerary.startDate,
      endDate: itinerary.endDate,
      createdAt: itinerary.createdAt,
      updatedAt: itinerary.updatedAt,
      activities: itinerary.activities && itinerary.activities[0] && itinerary.activities[0].id
        ? itinerary.activities.filter((a: any) => a !== null)
        : []
    };

    res.json(parsedItinerary);
  } catch (error) {
    console.error("Error fetching itinerary:", error);
    res.status(500).json({
      message: "Error fetching itinerary",
      error,
    });
  }
};

export const createItinerary = async (req: Request, res: Response) => {
  try {
    const { title, description, destination, startDate, endDate, activities } = req.body;

    // Validate required fields
    if (!title || !description || !destination || !startDate || !endDate) {
      return res.status(400).json({
        message: "Missing required fields: title, description, destination, startDate, endDate",
      });
    }

    // Insert itinerary
    const [result] = await db.query(
      `INSERT INTO itineraries (title, description, destination, start_date, end_date) 
       VALUES (?, ?, ?, ?, ?)`,
      [title, description, destination, startDate, endDate]
    );

    const insertResult = result as any;
    const itineraryId = insertResult.insertId;

    // Insert activities if provided
    if (activities && Array.isArray(activities) && activities.length > 0) {
      for (const activity of activities) {
        await db.query(
          `INSERT INTO activities 
           (itinerary_id, name, description, start_time, end_time, location, cost, notes) 
           VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            itineraryId,
            activity.name,
            activity.description,
            activity.startTime,
            activity.endTime,
            activity.location,
            activity.cost || 0,
            activity.notes || null,
          ]
        );
      }
    }

    // Fetch the created itinerary with activities
    const [createdItineraries] = await db.query(
      `SELECT i.id, i.title, i.description, i.destination, 
       i.start_date as startDate, i.end_date as endDate,
       i.created_at as createdAt, i.updated_at as updatedAt,
       JSON_ARRAYAGG(
         CASE 
           WHEN a.id IS NOT NULL THEN
             JSON_OBJECT(
               'id', a.id,
               'name', a.name,
               'description', a.description,
               'startTime', a.start_time,
               'endTime', a.end_time,
               'location', a.location,
               'cost', a.cost,
               'notes', a.notes
             )
           ELSE NULL
         END
       ) as activities
       FROM itineraries i
       LEFT JOIN activities a ON i.id = a.itinerary_id
       WHERE i.id = ?
       GROUP BY i.id, i.title, i.description, i.destination, i.start_date, i.end_date, i.created_at, i.updated_at`,
      [itineraryId]
    );

    const itineraryList = createdItineraries as any[];
    const itinerary = itineraryList[0];
    const createdItinerary = {
      id: itinerary.id,
      title: itinerary.title,
      description: itinerary.description,
      destination: itinerary.destination,
      startDate: itinerary.startDate,
      endDate: itinerary.endDate,
      createdAt: itinerary.createdAt,
      updatedAt: itinerary.updatedAt,
      activities: itinerary.activities && itinerary.activities[0] && itinerary.activities[0].id
        ? itinerary.activities.filter((a: any) => a !== null)
        : []
    };

    res.status(201).json(createdItinerary);
  } catch (error) {
    console.error("Error creating itinerary:", error);
    res.status(500).json({
      message: "Error creating itinerary",
      error,
    });
  }
};

export const updateItinerary = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { title, description, destination, startDate, endDate, activities } = req.body;

    // Validate required fields
    if (!title || !description || !destination || !startDate || !endDate) {
      return res.status(400).json({
        message: "Missing required fields: title, description, destination, startDate, endDate",
      });
    }

    // Update itinerary
    await db.query(
      `UPDATE itineraries 
       SET title = ?, description = ?, destination = ?, start_date = ?, end_date = ?, updated_at = NOW()
       WHERE id = ?`,
      [title, description, destination, startDate, endDate, id]
    );

    // Delete existing activities
    await db.query(`DELETE FROM activities WHERE itinerary_id = ?`, [id]);

    // Insert new activities
    if (activities && Array.isArray(activities) && activities.length > 0) {
      for (const activity of activities) {
        await db.query(
          `INSERT INTO activities 
           (itinerary_id, name, description, start_time, end_time, location, cost, notes) 
           VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            id,
            activity.name,
            activity.description,
            activity.startTime,
            activity.endTime,
            activity.location,
            activity.cost || 0,
            activity.notes || null,
          ]
        );
      }
    }

    // Fetch the updated itinerary with activities
    const [updatedItineraries] = await db.query(
      `SELECT i.id, i.title, i.description, i.destination, 
       i.start_date as startDate, i.end_date as endDate,
       i.created_at as createdAt, i.updated_at as updatedAt,
       JSON_ARRAYAGG(
         CASE 
           WHEN a.id IS NOT NULL THEN
             JSON_OBJECT(
               'id', a.id,
               'name', a.name,
               'description', a.description,
               'startTime', a.start_time,
               'endTime', a.end_time,
               'location', a.location,
               'cost', a.cost,
               'notes', a.notes
             )
           ELSE NULL
         END
       ) as activities
       FROM itineraries i
       LEFT JOIN activities a ON i.id = a.itinerary_id
       WHERE i.id = ?
       GROUP BY i.id, i.title, i.description, i.destination, i.start_date, i.end_date, i.created_at, i.updated_at`,
      [id]
    );

    const itineraryList = updatedItineraries as any[];
    if (itineraryList.length === 0) {
      return res.status(404).json({
        message: "Itinerary not found",
      });
    }

    const itinerary = itineraryList[0];
    const updatedItinerary = {
      id: itinerary.id,
      title: itinerary.title,
      description: itinerary.description,
      destination: itinerary.destination,
      startDate: itinerary.startDate,
      endDate: itinerary.endDate,
      createdAt: itinerary.createdAt,
      updatedAt: itinerary.updatedAt,
      activities: itinerary.activities && itinerary.activities[0] && itinerary.activities[0].id
        ? itinerary.activities.filter((a: any) => a !== null)
        : []
    };

    res.json(updatedItinerary);
  } catch (error) {
    console.error("Error updating itinerary:", error);
    res.status(500).json({
      message: "Error updating itinerary",
      error,
    });
  }
};

export const deleteItinerary = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    // Delete activities first (due to foreign key constraint)
    await db.query(`DELETE FROM activities WHERE itinerary_id = ?`, [id]);

    // Delete itinerary
    const [result] = await db.query(`DELETE FROM itineraries WHERE id = ?`, [id]);
    const deleteResult = result as any;

    if (deleteResult.affectedRows === 0) {
      return res.status(404).json({
        message: "Itinerary not found",
      });
    }

    res.status(204).send();
  } catch (error) {
    console.error("Error deleting itinerary:", error);
    res.status(500).json({
      message: "Error deleting itinerary",
      error,
    });
  }
};

