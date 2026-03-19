// TODO: Import the Pet model
const petModel = require('../models/petModel.js');


// TODO: Implement each controller function.
// Each controller should:
//   - Parse any needed data from req.params or req.body
//   - Call the appropriate Pet model method
//   - Send the appropriate response with the correct status code

module.exports.createPet = (req, res) => {
  // Parse the name from req.body
  // If name is missing, send a 400 response with an error message
  // Otherwise, create the pet and send a 201 response
    const { name } = req.body;
    if (!name || !String(name).trim()) {
      return res.status(400).send({ message: 'Invalid name' });
    }

    const newPet = petModel.create(String(name).trim());
    res.status(201).send(newPet);
};

module.exports.listPets = (req, res) => {
  // Get all pets and send them
  const petList = petModel.list();
  res.send(petList);
};

module.exports.getPet = (req, res) => {
  // Parse the id from req.params (remember to convert to a Number!)
  // If the pet is not found, send a 404 response with an error message
  // Otherwise, send the pet
  const { id } = req.params;
    const pet = petModel.find(Number(id));

    if (!pet) {
        return res.status(404).send({ message: `No pet with the id ${id}` });
    }
    res.send(pet);
};

module.exports.updatePet = (req, res) => {
  // Parse the id from req.params and the name from req.body
  // If name is missing, send a 400 response
  // If the pet is not found, send a 404 response
  // Otherwise, send the updated pet
    const { name } = req.body;
    const { id } = req.params;
    const updated = petModel.update(Number(id), name);
    if (!updated) return res.status(404).send({ message: `No pet with the id ${id}` });
    res.send(updated);
};

module.exports.deletePet = (req, res) => {
  // Parse the id from req.params
  // If the pet is not found, send a 404 response
  // Otherwise, send the deleted pet
  const { id } = req.params;
  const didDelete = petModel.destroy(Number(id));

  if (!didDelete) {
    return res.status(404).send({
      message: `No pet with the id ${id}`
    });
  }

  res.send(didDelete);
};
