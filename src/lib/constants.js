import { ROLES } from './roles.js'

export const APP_NAME = 'Campus Connect'

export const authSessionKey = 'campus_connect_session'

export const sidebarNav = {
  [ROLES.student]: [
    { label: 'Dashboard', path: '/student' },
    { label: 'Courses', path: '/student/courses' },
    { label: 'Attendance', path: '/student/attendance' },
    { label: 'Results', path: '/student/results' },
    { label: 'Exams', path: '/student/exams' },
    { label: 'Notifications', path: '/student/notifications' },
    { label: 'Chat', path: '/student/chat' },
  ],
  [ROLES.faculty]: [
    { label: 'Dashboard', path: '/faculty' },
    { label: 'Courses', path: '/faculty/courses' },
    { label: 'Attendance', path: '/faculty/attendance' },
    { label: 'Grades', path: '/faculty/grades' },
    { label: 'Exams', path: '/faculty/exams' },
    { label: 'Notifications', path: '/faculty/notifications' },
    { label: 'Chat', path: '/faculty/chat' },
  ],
  [ROLES.admin]: [
    { label: 'Dashboard', path: '/admin' },
    { label: 'Users', path: '/admin/users' },
    { label: 'Departments', path: '/admin/departments' },
    { label: 'Exams', path: '/admin/exams' },
    { label: 'Notifications', path: '/admin/notifications' },
    { label: 'Chat', path: '/admin/chat' },
  ],
}
