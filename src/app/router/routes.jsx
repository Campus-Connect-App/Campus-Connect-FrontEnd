import { createBrowserRouter, Navigate } from 'react-router'
import { PublicLayout } from '../../components/layout/PublicLayout.jsx'
import { AdminDashboard } from '../../features/admin/pages/AdminDashboard.jsx'
import { DepartmentManagement } from '../../features/admin/pages/DepartmentManagement.jsx'
import { UserManagement } from '../../features/admin/pages/UserManagement.jsx'
import { ForgotPasswordPage } from '../../features/auth/pages/ForgotPasswordPage.jsx'
import { LoginPage } from '../../features/auth/pages/LoginPage.jsx'
import { RegisterPage } from '../../features/auth/pages/RegisterPage.jsx'
import { ChatPage } from '../../features/communication/chat/pages/ChatPage.jsx'
import { NotificationsPage } from '../../features/communication/notifications/pages/NotificationsPage.jsx'
import { ExamManagement } from '../../features/exams/pages/ExamManagement.jsx'
import { ExamResults } from '../../features/exams/pages/ExamResults.jsx'
import { ExamSchedule } from '../../features/exams/pages/ExamSchedule.jsx'
import { FacultyAttendance } from '../../features/faculty/pages/FacultyAttendance.jsx'
import { FacultyCourses } from '../../features/faculty/pages/FacultyCourses.jsx'
import { FacultyDashboard } from '../../features/faculty/pages/FacultyDashboard.jsx'
import { FacultyGrades } from '../../features/faculty/pages/FacultyGrades.jsx'
import { LandingPage } from '../../features/landing/pages/LandingPage.jsx'
import { StudentAttendance } from '../../features/student/pages/StudentAttendance.jsx'
import { StudentCourses } from '../../features/student/pages/StudentCourses.jsx'
import { StudentDashboard } from '../../features/student/pages/StudentDashboard.jsx'
import { StudentResults } from '../../features/student/pages/StudentResults.jsx'
import { ROLES } from '../../lib/roles.js'
import { DashboardRoute } from './DashboardRoute.jsx'
import { GuestOnlyRoutes } from './GuestOnlyRoutes.jsx'

export const router = createBrowserRouter([
  {
    element: <PublicLayout />,
    children: [
      { index: true, element: <LandingPage /> },
      {
        path: 'auth',
        element: <GuestOnlyRoutes />,
        children: [
          { index: true, element: <Navigate replace to="login" /> },
          { path: 'login', element: <LoginPage /> },
          { path: 'register', element: <RegisterPage /> },
          { path: 'forgot-password', element: <ForgotPasswordPage /> },
        ],
      },
    ],
  },
  {
    path: 'student',
    element: <DashboardRoute role={ROLES.student} />,
    children: [
      { index: true, element: <StudentDashboard /> },
      { path: 'courses', element: <StudentCourses /> },
      { path: 'attendance', element: <StudentAttendance /> },
      { path: 'results', element: <StudentResults /> },
      { path: 'exams', element: <ExamSchedule audience={ROLES.student} /> },
      { path: 'notifications', element: <NotificationsPage /> },
      { path: 'chat', element: <ChatPage /> },
    ],
  },
  {
    path: 'faculty',
    element: <DashboardRoute role={ROLES.faculty} />,
    children: [
      { index: true, element: <FacultyDashboard /> },
      { path: 'courses', element: <FacultyCourses /> },
      { path: 'attendance', element: <FacultyAttendance /> },
      { path: 'grades', element: <FacultyGrades /> },
      { path: 'exams', element: <ExamSchedule audience={ROLES.faculty} /> },
      { path: 'notifications', element: <NotificationsPage /> },
      { path: 'chat', element: <ChatPage /> },
    ],
  },
  {
    path: 'admin',
    element: <DashboardRoute role={ROLES.admin} />,
    children: [
      { index: true, element: <AdminDashboard /> },
      { path: 'users', element: <UserManagement /> },
      { path: 'departments', element: <DepartmentManagement /> },
      { path: 'exams', element: <ExamManagement /> },
      { path: 'exam-results', element: <ExamResults /> },
      { path: 'notifications', element: <NotificationsPage /> },
      { path: 'chat', element: <ChatPage /> },
    ],
  },
  { path: '*', element: <Navigate replace to="/" /> },
])
