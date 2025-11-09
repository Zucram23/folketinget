const express = require('express');
const router = express.Router();
const {validatePerson} = require("../validators/personValidator");
const controller = require("../Controllers/personController");

router.post('/person', validatePerson, controller.create);
router.get('/persons', controller.getAll);
router.get('/persons/:id', controller.getById);
router.put('/persons/:id', validatePerson, controller.update);
router.delete('/persons/:id', controller.delete);

module.exports = router;