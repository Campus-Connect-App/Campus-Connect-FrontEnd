import { apiClient } from './apiClient.js'
import { endpoints } from './endpoints.js'

export function getExams() {
  return apiClient(endpoints.exams.list)
}

export function getExamResults() {
  return apiClient(endpoints.exams.results)
}
