import api from './axios'

// ─────────────────────────────────────────────────────────────────
// TEACHER API
// Base URL: /api/teachers
// ─────────────────────────────────────────────────────────────────

// GET /api/teachers
export const getAllTeachers = () =>
  api.get('/teachers')

// GET /api/teachers/:id
export const getTeacherById = (id) =>
  api.get(`/teachers/${id}`)

// GET /api/teachers/department/:departmentId
export const getTeachersByDepartment = (departmentId) =>
  api.get(`/teachers/department/${departmentId}`)

// GET /api/teachers/status/:status
// status: ACTIVE | ON_LEAVE | RETIRED
export const getTeachersByStatus = (status) =>
  api.get(`/teachers/status/${status}`)

// GET /api/teachers/filter?departmentId=1&status=ACTIVE
export const filterTeachers = (departmentId, status) =>
  api.get('/teachers/filter', { params: { departmentId, status } })

// GET /api/teachers/search?lastName=Uwase
export const searchTeachers = (lastName) =>
  api.get('/teachers/search', { params: { lastName } })

// POST /api/teachers
// body: { firstName, lastName, email, status, department: { id } }
export const createTeacher = (teacherData) =>
  api.post('/teachers', teacherData)

// PUT /api/teachers/:id
export const updateTeacher = (id, teacherData) =>
  api.put(`/teachers/${id}`, teacherData)

// DELETE /api/teachers/:id
export const deleteTeacher = (id) =>
  api.delete(`/teachers/${id}`)
