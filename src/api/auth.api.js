import { apiClient } from './apiClient.js'
import { endpoints } from './endpoints.js'

export function loginUser(payload) {
  return apiClient(endpoints.auth.login, {
    method: 'POST',
    body: payload,
  })
}

export function registerUser(payload) {
  return apiClient(endpoints.auth.register, {
    method: 'POST',
    body: payload,
  })
}

export function getCurrentUser() {
  return apiClient(endpoints.auth.me)
}
