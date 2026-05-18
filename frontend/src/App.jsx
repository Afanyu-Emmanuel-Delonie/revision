import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './layouts/Layout'
import StudentsPage from './pages/StudentsPage'
import RegistrationsPage from './pages/RegistrationsPage'
import AcademicUnitsPage from './pages/AcademicUnitsPage'
import RefPage from './pages/RefPage'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout/>}>
        <Route index element={<Navigate to="/students" replace/>}/>
        <Route path="students"       element={<StudentsPage/>}/>
        <Route path="registrations"  element={<RegistrationsPage/>}/>
        <Route path="academic-units" element={<AcademicUnitsPage/>}/>
        <Route path="reference"      element={<RefPage/>}/>
      </Route>
      <Route path="*" element={<Navigate to="/students" replace/>}/>
    </Routes>
  )
}
