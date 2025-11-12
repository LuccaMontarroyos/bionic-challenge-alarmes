import express from 'express'
import AlarmController from '../controllers/AlarmController.js'

const router = express.Router()

router.post('/', AlarmController.store)
router.get('/', AlarmController.index)

export default router
