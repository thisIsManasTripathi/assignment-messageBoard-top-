const { Router } = require('express')

newMessageRouter = Router()

newMessageRouter.get('/', (req, res) => {
    res.render('form')
})
newMessageRouter.post('/', (req, res) => {
  console.log(req.body.user)  
  res.send(req.body)
})

module.exports = newMessageRouter