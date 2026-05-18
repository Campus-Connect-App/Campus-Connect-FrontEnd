import { apiClient } from './apiClient.js'
import { endpoints } from './endpoints.js'

export function getChatThreads() {
  return apiClient(endpoints.chat.threads)
}
