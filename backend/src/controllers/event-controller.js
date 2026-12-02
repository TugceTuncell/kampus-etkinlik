
import mongoose from "mongoose";
import { Event } from "../models/event-model.js";
import { todayStart } from "../utils/date.js";

const PROTECTED_FIELDS = [
  "_id",
  "createdAt",
  "updatedAt",
  "__v",
  "owner",
];

const EDITABLE_FIELDS = [
  "title",
  "category",
  "capacity",
  "date",
  "time",
  "location",
  "description",
];

function notFound(res) {
  return res.status(404).json({
    error: { message: "Event not found" },
  });
}

function forbidden(res) {
  return res.status(403).json({
    error: { message: "You do not own this event" },
  });
}

function handleWriteError(err, res, next) {
  if (err.name === "ValidationError" || err.name === "CastError") {
    return res.status(400).json({
      error: { message: err.message },
    });
  }

  return next(err);
}

export async function getEvents(req, res, next) {
  try {
    const { category, search } = req.query;
    const filter = {};

    if (
      (category !== undefined && typeof category !== "string") ||
      (search !== undefined && typeof search !== "string")
    ) {
      return res.status(400).json({
        error: {
          message: "category and search must be strings",
        },
      });
    }

    if (category) {
      filter.category = category;
    }

    if (search) {
      const escaped = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

      filter.title = {
        $regex: escaped,
        $options: "i",
      };
    }

    const events = await Event.find(filter).sort({ date: 1 });

    res.json(events);
  } catch (err) {
    next(err);
  }
}

export async function getUpcomingEvents(req, res, next) {
  try {
    const events = await Event.find({
      date: { $gte: todayStart() },
    }).sort({
      date: 1,
      time: 1,
    });

    res.json(events);
  } catch (err) {
    next(err);
  }
}

export async function getEventById(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return notFound(res);
    }

    const event = await Event.findById(req.params.id);

    if (!event) {
      return notFound(res);
    }

    res.json(event);
  } catch (err) {
    next(err);
  }
}

export async function createEvent(req, res, next) {
  try {
    const event = await Event.create({
      ...(req.body ?? {}),
      owner: req.user.id,
    });

    res.status(201).json(event);
  } catch (err) {
    handleWriteError(err, res, next);
  }
}

export async function updateEvent(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return notFound(res);
    }

    const event = await Event.findById(req.params.id);

    if (!event) {
      return notFound(res);
    }

    if (event.owner?.toString() !== req.user.id.toString()) {
      return forbidden(res);
    }

    const body = req.body ?? {};

    if (typeof body !== "object" || Array.isArray(body)) {
      return res.status(400).json({
        error: { message: "Body must be a JSON object" },
      });
    }

    const fields = Object.keys(body);

    if (fields.length === 0) {
      return res.status(400).json({
        error: { message: "Body is empty" },
      });
    }

    const protectedFields = fields.filter((key) =>
      PROTECTED_FIELDS.includes(key)
    );

    if (protectedFields.length > 0) {
      return res.status(400).json({
        error: {
          message: protectedFields.join(", ") + " cannot be changed",
        },
      });
    }

    if (fields.some((key) => !EDITABLE_FIELDS.includes(key))) {
      return res.status(400).json({
        error: { message: "Unknown event field" },
      });
    }

    const updatedEvent = await Event.findByIdAndUpdate(
      req.params.id,
      body,
      {
        returnDocument: "after",
        runValidators: true,
      }
    );

    if (!updatedEvent) {
      return notFound(res);
    }

    res.status(200).json(updatedEvent);
  } catch (err) {
    handleWriteError(err, res, next);
  }
}

export async function deleteEvent(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return notFound(res);
    }

    const event = await Event.findById(req.params.id);

    if (!event) {
      return notFound(res);
    }

    if (event.owner?.toString() !== req.user.id.toString()) {
      return forbidden(res);
    }

    await Event.findByIdAndDelete(req.params.id);

    return res.status(204).end();
  } catch (err) {
    next(err);
  }
}
