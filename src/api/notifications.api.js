import { apiClient } from './apiClient.js'
import { endpoints } from './endpoints.js'

export function getNotifications() {
  return apiClient(endpoints.notifications.list)
}
