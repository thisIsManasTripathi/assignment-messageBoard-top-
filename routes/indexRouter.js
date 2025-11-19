const { Router } = require('express')
const fetchMessageController = require('../controllers/fetchingMessageController')

indexRouter = Router()

indexRouter.get('/', fetchMessageController)

indexRouter.post('/', (req, res, next) => {
  
  res.redirect('/')
})


module.exports = indexRouter