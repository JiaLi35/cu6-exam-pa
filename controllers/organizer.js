/*
    instruction: setup the organizer controller with the following functions:
    - getOrganizers - Retrieve all organizers
    - getOrganizer - Retrieve a specific organizer
    - AddNewOrganizer - Add a new organizer
    - updateOrganizer - Update an organizer
    - deleteOrganizer - Delete an organizer
*/
const Organizer = require("../models/organizer");

const getOrganizers = async () => {
  return await Organizer.find();
};

const getOrganizer = async (id) => {
  return await Organizer.findById(id);
};

const addOrganizer = async (name, bio, contact) => {
  const newOrganizer = new Organizer({
    name,
    bio,
    contact,
  });
  await newOrganizer.save();
  return newOrganizer;
};

const updateOrganizer = async (id, name, bio, contact) => {
  const updatedOrganizer = await Organizer.findByIdAndUpdate(
    id,
    {
      name,
      bio,
      contact,
    },
    {
      new: true,
    }
  );

  if (!updatedOrganizer) {
    throw new Error(`The organizer with this id ${id} doesn't exist.`);
  }

  return updatedOrganizer;
};

const deleteOrganizer = async (id) => {
  const deletedOrganizer = await Organizer.findByIdAndDelete(id);

  if (!deletedOrganizer) {
    throw new Error(`The organizer with this id ${id} doesn't exist.`);
  }

  return;
};

module.exports = {
  getOrganizers,
  getOrganizer,
  addOrganizer,
  updateOrganizer,
  deleteOrganizer,
};
