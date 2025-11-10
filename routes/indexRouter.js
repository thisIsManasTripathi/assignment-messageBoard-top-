const { Router } = require('express')

const messages = [
  {
    text: "Hi there!",
    user: "Amando",
    added: new Date()
  },
  {
    text: "Hello World!",
    user: "Charles",
    added: new Date()
  }
];

indexRouter = Router()

indexRouter.get('/', (req, res) => {
    res.render('index', {messages: messages})
})

indexRouter.post('/', (req, res, next) => {
  messages.push(req.body)
  res.redirect('/')
})


module.exports = indexRouter