
const { default: mongoose } = require('mongoose');
const questionModel = require('../models/question.model')
const express = require('express');
const router = express.Router();


router.get('/', async (req, res) => {
    try {
        const collections = await mongoose.connection.db.listCollections().toArray();

        console.log("Collections in DB:");
        collections.forEach(col => console.log(col.name));

        res.json({ message: "Collections fetched successfully", collections });
    } catch (err) {
        console.error("Error while listing collections:", err);
        res.status(500).json({ success: false, error: err.message });
    }
});

router.get('/start', async (req, res) => {
    try {
        const question = await questionModel.find()
        if (!question) throw new Error("no question");
        res.json({ "questions": question })

    } catch (err) {
        res.status(500).json({ success: false, error: err.message })
    }
})

router.post('/start', async (req, res) => {
    try {
        const { data } = req.body;
        // console.log(Object.keys(data))

        let score = 0;
        let total = Object.keys(data).length;

        for (let questionId of Object.keys(data)) {
            const userAnswer = data[questionId];

            const question = await questionModel.findById(questionId)

            if(question){
                if(question.answer == userAnswer) score++;
            }
        } 

        res.json({
            success:true,
            score:score,
            totalScore : total
        })

    } catch (err) {
        res.status(500).json({ success: false, error: err.message })
    }
})

module.exports = router;