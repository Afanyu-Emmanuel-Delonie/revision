import { Routes, Route, Navigate } from 'react-router-dom'

// Layouts
import DashboardLayout from './layouts/DashboardLayout'
import HeaderLayout    from './layouts/HeaderLayout'

import ComponentRef from './ComponentRef'
import HomePage      from './pages/HomePage'
import DashboardHome   from './pages/DashboardHome'
import StudentsPage    from './pages/StudentsPage'
import CoursesPage     from './pages/CoursesPage'
import TeachersPage    from './pages/TeachersPage'
import DepartmentsPage from './pages/DepartmentsPage'
import EnrollmentsPage from './pages/EnrollmentsPage'
import LocationsPage   from './pages/LocationsPage'


// ─────────────────────────────────────────────────────────────────
// ROUTES
//
// /                → LayoutPicker  (choose a layout)
//
// /home            → HeaderLayout  (public topbar layout)
//   /home          → HomePage      (courses from backend)
//
// /dashboard       → DashboardLayout  (sidebar + topbar)
//   index          → DashboardHome
//   students       → StudentsPage
//   courses        → CoursesPage
//   teachers       → TeachersPage
//   departments    → DepartmentsPage
//   enrollments    → EnrollmentsPage
//   locations      → LocationsPage
//
// /components      → ComponentRef  (UI reference sheet)
// ─────────────────────────────────────────────────────────────────

export default function App() {
  return (
    <Routes>

      {/* Component reference — main entry point */}
      <Route path="/" element={<ComponentRef />} />

      {/* Header layout — public */}
      <Route path="/home" element={<HeaderLayout />}>
        <Route index element={<HomePage />} />
      </Route>

      {/* Dashboard layout — admin */}
      <Route path="/dashboard" element={<DashboardLayout />}>
        <Route index                  element={<DashboardHome />} />
        <Route path="students"        element={<StudentsPage />} />
        <Route path="courses"         element={<CoursesPage />} />
        <Route path="teachers"        element={<TeachersPage />} />
        <Route path="departments"     element={<DepartmentsPage />} />
        <Route path="enrollments"     element={<EnrollmentsPage />} />
        <Route path="locations"       element={<LocationsPage />} />
      </Route>

      {/* Component reference */}
      <Route path="/components" element={<ComponentRef />} />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />

    </Routes>
  )
}
