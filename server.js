const express = require('express')
const app = express()
const userRoutes = require("./routes/user")
const adminRoutes = require('./routes/admin')
const path = require('path')
const connectDB = require('./db/connectDB')
const session = require('express-session')
const nocache = require('nocache')

const logger = require('./middleware/logger')
const errorHandler = require('./middleware/errorHandler')

app.use(nocache())
app.use(session({
    secret: 'mysecretkey',
    resave: false,
    saveUninitialied: false,
    cookie:{
        maxAge: 1000*60*60*24
    }
}))

app.set('views', path.join(__dirname, 'views'))
app.set('view engine', 'hbs')
app.use(express.static(path.join(__dirname, "public")));


app.use(express.urlencoded({extended: true}))
app.use(express.json())

app.use(logger) //it saves the logging details

app.use('/user', userRoutes)
app.use('/admin', adminRoutes)

app.use(errorHandler)



connectDB()

app.listen(3000, ()=>{
    console.log("server started successfully");
    
})