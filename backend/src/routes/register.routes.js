const express = require('express');
const userModel = require('../models/user.model');
const router = express.Router();

router.get('/', (req, res) => {
    res.send("hello kanhaji ye register page hai")
})

router.post('/', async (req, res) => {

    try {
        const { name, email, password } = req.body;

        const existingUser = await userModel.findOne({ email })

        if (!existingUser) {
            const user = await userModel.create({ name, email, password });
            res.status(201).json({ message: "User registered successfully" });
        } else {
            throw new Error('User Already Exists')
        }
    }
    catch (err) {
        res.status(400).json({ message: err.message });
    }

})


module.exports = router;