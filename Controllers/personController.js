const Person = require("../models/person");

exports.create = async (req, res) => {
    const person = await Person.create(req.body);
    await person.save();
     res.status(201).json(person);
};

exports.getAll = async (req, res) => {
    const persons = await Person.find();
    res.status(200).json(persons);
}

exports.getById = async (req, res) => {
    const person = await Person.findById(req.params.id);
    if (!person) {
        res.status(404).json({ message: 'No such person with this id' });
    }
    res.status(200).json(person);
}

exports.update = async (req, res) => {
    const person = await Person.findByIdAndUpdate(req.params.id, req.body);
    if (!person) {
        res.status(404).json({ message: 'No such person with this id' });
    }
    res.status(200).json(person);
}

exports.delete = async (req, res) => {
    const person = await Person.findByIdAndDelete(req.params.id);
    if (!person) {
        res.status(404).json({ message: 'No such person with this id' });
    }
    res.status(200).json(person);
}