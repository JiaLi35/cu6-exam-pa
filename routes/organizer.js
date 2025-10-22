/*
    instruction: setup the routes for the organizer entity according to the following requirements:
    - `GET /organizers`: List all organizers
    - `GET /organizers/:id`: Get a specific organizer by its id
    - `POST /organizers`: Add a new organizer
    - `PUT /organizers/:id`: Update an organizer
    - `DELETE /organizers/:id`: Delete an organizer
*/

const express = require("express");
const router = express.Router();
const {
  getOrganizer,
  getOrganizers,
  addOrganizer,
  deleteOrganizer,
  updateOrganizer,
} = require("../controllers/organizer");

router.get("/", async (req, res) => {
  try {
    const organizers = await getOrganizers();

    if (organizers.length === 0) {
      return res
        .status(200)
        .send({ message: "No organizers have been created yet." });
    }

    res.status(200).send(organizers);
  } catch (error) {
    console.log(error);
    res.status(400).send({ message: error.message });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const organizer = await getOrganizer(id);

    if (!organizer) {
      return res
        .status(404)
        .send({ message: `The organizer with this id ${id} doesn't exist.` });
    }

    res.status(200).send(organizer);
  } catch (error) {
    console.log(error);
    res.status(400).send({ message: error.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const { name, bio, contact } = req.body;

    // error checking
    if (!name.trim()) {
      return res.status(400).send({ message: "Name field is required." });
    }

    res.status(200).send(await addOrganizer(name, bio, contact));
  } catch (error) {
    console.log(error);
    res.status(400).send({ message: error.message });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const { name, bio, contact } = req.body;

    // error checking
    if (!name.trim()) {
      return res.status(400).send({ message: "Name field is required." });
    }

    res.status(200).send(await updateOrganizer(id, name, bio, contact));
  } catch (error) {
    console.log(error);
    res.status(400).send({ message: error.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    await deleteOrganizer(id);
    res.status(200).send({
      message: `Organizer with the id ${id} has been deleted successfully.`,
    });
  } catch (error) {
    console.log(error);
    res.status(400).send({ message: error.message });
  }
});

module.exports = router;
