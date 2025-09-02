const express = require('express');
const userModel = require('../models/user.model');
const router = express.Router();


router.get('/', (req, res) => {
    res.send("hello kanhaji")
})

router.post('/', async (req, res) => {

    try {
        const { email, password } = req.body;
        let user = await userModel.findOne({ email: email });

        if (!user) throw new Error('Invalid credentials');

        if (user.password === password) {
            res.status(200).json({ message: "Login Successfull", user: user });
        } 
        else throw new Error('Invalid credentials');
    } catch (err) {
        return res.status(401).json({ error: err.message});
    }
})


//register-part



module.exports = router;