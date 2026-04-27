const User = require("../models/User")
class UsersController {
    getAll = async (req, res) => {
        const users = await User.find()
        res.status(200).json({ data: users })
    }

    getById = (req, res) => {

    }

    add = async (req, res) => {
        const { username, age } = req.body;

        const user = await User.create({ username, age, active: true });

        res.status(201).json({ data: user })
    }

    update = (req, res) => {

    }

    remove = async (req, res) => {
        const id = req.params.id;

        const user = await User.findByIdAndDelete(id);
        
        res.status(200).json({ data: null })
    }
}

module.exports = new UsersController();