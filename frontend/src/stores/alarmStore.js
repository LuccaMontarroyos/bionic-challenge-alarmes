import { defineStore } from 'pinia'
import api from '@/services/api'

export const useAlarmStore = defineStore('alarm', {
  state: () => ({
    alarms: [],
    loading: false,
    page: 1,
    totalPages: 1,
    limit: 12,
    lastFilters: {
      type: '',
      deviceType: '',
    },
    _highlightTimeout: null,
    _interval: null,
  }),

  actions: {
    async fetchAlarms({ page = this.page, type, deviceType, silent = false } = {}) {
      if (!silent) this.loading = true

      if (!silent && this._highlightTimeout) {
        clearTimeout(this._highlightTimeout)
        this._highlightTimeout = null
      }

      try {
        if (type !== undefined) this.lastFilters.type = type
        if (deviceType !== undefined) this.lastFilters.deviceType = deviceType

        const { data } = await api.get('/alarm', {
          params: {
            page,
            limit: this.limit,
            type: this.lastFilters.type || undefined,
            deviceType: this.lastFilters.deviceType || undefined,
          },
        })

        const newAlarms = data.alarms || []
        this.totalPages = Number(data.totalPages) || 1
        this.page = Number(data.currentPage) || page || 1

        const existingIds = silent ? new Set(this.alarms.map((a) => a._id)) : new Set()

        const processedAlarms = newAlarms.map((alarm) => {
          const isNew = silent && !existingIds.has(alarm._id)
          return { ...alarm, isNew }
        })

        this.alarms = processedAlarms

        if (processedAlarms.some((a) => a.isNew)) {
          if (this._highlightTimeout) clearTimeout(this._highlightTimeout)

          this._highlightTimeout = setTimeout(() => {
            this.alarms = this.alarms.map((a) => (a.isNew ? { ...a, isNew: false } : a))
            this._highlightTimeout = null
          }, 3000)
        }
      } catch (error) {
      } finally {
        if (!silent) this.loading = false
      }
    },

    startAutoUpdate() {
      this.stopAutoUpdate()
      this.fetchAlarms()

      this._interval = setInterval(() => {
        this.fetchAlarms({
          page: this.page,
          type: this.lastFilters.type,
          deviceType: this.lastFilters.deviceType,
          silent: true,
        })
      }, 5000)
    },

    stopAutoUpdate() {
      if (this._interval) {
        clearInterval(this._interval)
        this._interval = null
      }
      if (this._highlightTimeout) {
        clearTimeout(this._highlightTimeout)
        this._highlightTimeout = null
      }
    },
  },
})
