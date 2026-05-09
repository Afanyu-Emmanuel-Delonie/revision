import api from './axios'

// ─────────────────────────────────────────────────────────────────
// STUDENT API
// Base URL: /api/students
// ─────────────────────────────────────────────────────────────────

// GET /api/students
export const getAllStudents = () =>
  api.get('/students')

// GET /api/students/:id
export const getStudentById = (id) =>
  api.get(`/students/${id}`)

// GET /api/students/status/:status
// status: ACTIVE | SUSPENDED | GRADUATED
export const getStudentsByStatus = (status) =>
  api.get(`/students/status/${status}`)

// GET /api/students/location/:locationId
export const getStudentsByLocation = (locationId) =>
  api.get(`/students/location/${locationId}`)

// GET /api/students/filter?status=ACTIVE&locationId=5
export const filterStudents = (status, locationId) =>
  api.get('/students/filter', { params: { status, locationId } })

// GET /api/students/search?lastName=Mutabazi
export const searchStudents = (lastName) =>
  api.get('/students/search', { params: { lastName } })

// GET /api/students/born-after?date=2000-01-01
export const getStudentsBornAfter = (date) =>
  api.get('/students/born-after', { params: { date } })

// POST /api/students
// body: { firstName, lastName, email, dateOfBirth, status, location: { id } }
export const createStudent = (studentData) =>
  api.post('/students', studentData)

// PUT /api/students/:id
export const updateStudent = (id, studentData) =>
  api.put(`/students/${id}`, studentData)

// DELETE /api/students/:id
export const deleteStudent = (id) =>
  api.delete(`/students/${id}`)
