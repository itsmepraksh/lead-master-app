const express = require('express');  
const app = express();  
const loginRoutes = require('./routes/login.routes');
const registerRoutes = require('./routes/register.routes');
const examRoutes = require('./routes/exam.routes');
const cors = require('cors')

app.use(cors({
    origin:"http://localhost:5173",
    methods:['GET','POST','PUT','DELETE'],
    credentials :true
}))

app.use(express.json()); 
app.use('/login',loginRoutes);
app.use('/register', registerRoutes);
app.use('/exam', examRoutes);

 



module.exports = app;