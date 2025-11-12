import { Schema, model } from 'mongoose'

const AlarmSchema = new Schema({
  serial: {
    type: String,
    required: true,
  },
  type: {
    type: Number,
    required: true,
  },
  checked: {
    type: Boolean,
    default: false,
  },
  deviceType: {
    type: Number,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
})

export default model('Alarm', AlarmSchema)
