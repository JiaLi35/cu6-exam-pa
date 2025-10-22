/*
    instruction: setup the controller functions to handle event registrations
    - getRegistrationsByEvent - Retrieve all registrations for a specific event (use `populate()` to get event details)
    - createRegistration - Create a new registration for an event (ensure no duplicate registrations for the same email and event)
*/

const Registration = require("../models/registration");

const getRegistrationByEvent = async (id) => {
  return await Registration.find({ event: id }).populate("event");
};

const createRegistration = async (event, name, email, phone) => {
  const existingRegistration = await Registration.findOne({
    event: event,
    email: email,
  });

  if (existingRegistration) {
    throw new Error(
      "A Registration already exists for this email. Please use a different email."
    );
  }

  const newRegistration = new Registration({
    event,
    name,
    email,
    phone,
  });

  await newRegistration.save();

  return newRegistration;
};

module.exports = {
  getRegistrationByEvent,
  createRegistration,
};
