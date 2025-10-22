/*
    instruction: setup the event routes according to the following requirements:
    - `GET /events`: List all events with sorting, pagination and filtering
    - `GET /events/:id`: Get a specific event by its id
    - `POST /events`: Add a new event
    - `PUT /events/:id`: Update an event
    - `DELETE /events/:id`: Delete an event
*/

const express = require("express");
const router = express.Router();
const {
  getEvents,
  getEvent,
  addEvent,
  updateEvent,
  deleteEvent,
} = require("../controllers/event");

router.get("/", async (req, res) => {
  try {
    //query params
    const { sortBy, sort, page, limit, category } = req.query;

    const events = await getEvents(sortBy, sort, page, limit, category);

    if (events.length === 0) {
      return res
        .status(200)
        .send({ message: "No events have been created yet." });
    }

    res.status(200).send(events);
  } catch (error) {
    console.log(error);
    res.status(400).send({ message: error.message });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const event = await getEvent(id);

    if (!event) {
      return res
        .status(404)
        .send({ message: `Event with this id ${id} doesn't exist.` });
    }

    res.status(200).send(event);
  } catch (error) {
    console.log(error);
    res.status(400).send({ message: error.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const { title, organizer, date, location, category, description } =
      req.body;

    // error checking
    if (
      !title.trim() ||
      !organizer.trim() ||
      !date.trim() ||
      !location.trim()
    ) {
      return res
        .status(400)
        .send({ message: "Please fill in the required fields." });
    }

    res
      .status(200)
      .send(
        await addEvent(title, organizer, date, location, category, description)
      );
  } catch (error) {
    console.log(error);
    res.status(400).send({ message: error.message });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const { title, organizer, date, location, category, description } =
      req.body;

    // error checking
    if (
      !title.trim() ||
      !organizer.trim() ||
      !date.trim() ||
      !location.trim()
    ) {
      return res
        .status(400)
        .send({ message: "Please fill in the required fields." });
    }

    res
      .status(200)
      .send(
        await updateEvent(
          id,
          title,
          organizer,
          date,
          location,
          category,
          description
        )
      );
  } catch (error) {
    console.log(error);
    res.status(400).send({ message: error.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    await deleteEvent(id);
    res.status(200).send({
      message: `Event with the id ${id} has been deleted successfully.`,
    });
  } catch (error) {
    console.log(error);
    res.status(400).send({ message: error.message });
  }
});

module.exports = router;
