const User = require('../models/userModel');

const createUser = async (req, res) => {
    try {
        const { name, age } = req.body;

        const newUser = new User({ name, age });
        await newUser.save();

        res.status(200).json(newUser);
    } catch (error) {
        res.status(500).json({ message: "Error saving user" });
    }
};

module.exports = { createUser };