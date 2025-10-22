/*
    instruction: This file defines the routes for managing event registrations.
    - `GET /registrations?event=xxx`: Get all registrations for a specific event
    - `POST /registrations`: Create a new registration for an event
*/
const express = require("express");
const router = express.Router();
const {
  getRegistrationByEvent,
  createRegistration,
} = require("../controllers/registration");

router.get("/", async (req, res) => {
  try {
    const id = req.query.event;

    // if the user doesn't key in the id
    if (!id) {
      return res.status(400).send({ message: "ID is required." });
    }

    const registration = await getRegistrationByEvent(id);

    if (!registration) {
      return res
        .status(404)
        .send({ message: `Registration with this id ${id} doesn't exist.` });
    }

    res.status(200).send(registration);
  } catch (error) {
    console.log(error);
    res.status(400).send({ message: error.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const { event, name, email, phone } = req.body;

    // error checking
    if (!event.trim() || !name.trim() || !email.trim() || !phone.trim()) {
      return res
        .status(400)
        .send({ message: "Please fill in all the fields." });
    }

    res.status(200).send(await createRegistration(event, name, email, phone));
  } catch (error) {
    console.log(error);
    res.status(400).send({ message: error.message });
  }
});

module.exports = router;
