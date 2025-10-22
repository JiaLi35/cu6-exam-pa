/*
    Instruction: setup the event controller with the following functions:
    - getEvents - Retrieve all events (use `populate()` to get organizer details)
    - getEvent - Retrieve a specific event (use `populate()` to get organizer details)
    - AddNewEvent - Add a new event
    - updateEvent - Update an event
    - deleteEvent - Delete an event
*/
const Event = require("../models/event");

/* 
    ALL OF THESE ARE OPTIONAL FILTERING / SORTING (IF NOT SPECIFIED, SORT BY DEFAULT ONLY)

    sortBy: (default: "date") 
    sort: "asc" / "desc" (default: "asc")
    page: default: 1
    limit: default: 10
    category: filter by category (optional)
*/

const getEvents = async (
  sortBy = "date",
  sort = "asc",
  page = 1,
  limit = 10,
  category
) => {
  let filter = {};

  if (category) {
    filter.category = category;
  }

  const sortOrder = sort === "desc" ? -1 : 1;

  return await Event.find()
    .populate("organizer")
    .find(filter)
    .limit(limit) // limit the number of items shown
    .skip((page - 1) * limit) // skip the amount of items
    .sort({ [sortBy]: sortOrder }); // sort by name (default ascending)
};

const getEvent = async (id) => {
  return await Event.findById(id).populate("organizer");
};

const addEvent = async (
  title,
  organizer,
  date,
  location,
  category,
  description
) => {
  const newEvent = new Event({
    title,
    organizer,
    date,
    location,
    category,
    description,
  });
  await newEvent.save();
  return newEvent;
};

const updateEvent = async (
  id,
  title,
  organizer,
  date,
  location,
  category,
  description
) => {
  const updatedEvent = await Event.findByIdAndUpdate(
    id,
    {
      title,
      organizer,
      date,
      location,
      category,
      description,
    },
    {
      new: true,
    }
  );

  if (!updatedEvent) {
    throw new Error(`The event with this id ${id} doesn't exist.`);
  }

  return updatedEvent;
};

const deleteEvent = async (id) => {
  const deletedEvent = await Event.findByIdAndDelete(id);

  if (!deletedEvent) {
    throw new Error(`The event with this id ${id} doesn't exist.`);
  }

  return;
};

module.exports = {
  getEvents,
  getEvent,
  addEvent,
  updateEvent,
  deleteEvent,
};
