import Alarm from '../models/Alarm.js'

class AlarmController {
  async store(req, res) {
    try {
      const alarm = await Alarm.create(req.body)
      return res.status(201).json(alarm)
    } catch (error) {
      return res.status(500).json({ error: 'Erro ao salvar alarme', details: error.message })
    }
  }

  async index(req, res) {
    try {
      const { type, deviceType, page = 1, limit = 12 } = req.query
      const filters = {}

      if (type) {
        filters.type = Number(type)
      }
      if (deviceType) {
        filters.deviceType = Number(deviceType)
      }

      const skip = (page - 1) * limit

      const total = await Alarm.countDocuments(filters)

      const alarms = await Alarm.find(filters)
        .sort({ createdAt: -1 })
        .skip(Number(skip))
        .limit(Number(limit))

      return res.status(200).json({
        alarms,
        total,
        currentPage: Number(page),
        limit: Number(limit),
        totalPages: Math.ceil(total / limit),
      })
    } catch (error) {
      return res.status(500).json({ error: 'Erro ao buscar alarmes', details: error.message })
    }
  }
}

export default new AlarmController()
