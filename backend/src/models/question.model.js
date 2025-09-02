const mongoose = require('mongoose');

const questionSchema =  new mongoose.Schema({
    questionType : {type:String,required:true},
    options : {type:[String],required:true},
    answer : {type:String, required:true}, 
})


const questionModel = mongoose.model("Question",questionSchema)
module.exports = questionModel;