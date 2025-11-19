const { Router } = require('express')
const fetchMessageController = require('../controllers/fetchingMessageController')
const addMessageController = require('../controllers/addingMessageController')

indexRouter = Router()

indexRouter.get('/', fetchMessageController)

indexRouter.post('/', (req, res, next) => {
  addMessageController(req, res)
  res.redirect('/')
})


module.exports = indexRouter