const express = require('express')
const path = require('node:path')
const indexRouter = require('./routes/indexRouter')
const newMessageRouter = require('./routes/newMessageRouter')

app = express()

app.set("views", path.join(__dirname, "views"))
app.set("view engine", "ejs")

app.use(express.urlencoded({extended: true}))
app.use('/new', newMessageRouter)
app.use('/', indexRouter)

app.listen(8080, (err)=>{
    console.log("Message Board is live :)")
    // console.log(err)
})