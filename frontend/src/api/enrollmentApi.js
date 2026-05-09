import api from './axios'

// ─────────────────────────────────────────────────────────────────
// ENROLLMENT API
// Base URL: /api/enrollments
// ─────────────────────────────────────────────────────────────────

// GET /api/enrollments
export const getAllEnrollments = () =>
  api.get('/enrollments')

// GET /api/enrollments/:id
export const getEnrollmentById = (id) =>
  api.get(`/enrollments/${id}`)

// GET /api/enrollments/student/:studentId
export const getEnrollmentsByStudent = (studentId) =>
  api.get(`/enrollments/student/${studentId}`)

// GET /api/enrollments/course/:courseId
export const getEnrollmentsByCourse = (courseId) =>
  api.get(`/enrollments/course/${courseId}`)

// GET /api/enrollments/status/:status
// status: ENROLLED | PASSED | FAILED | DROPPED
export const getEnrollmentsByStatus = (status) =>
  api.get(`/enrollments/status/${status}`)

// GET /api/enrollments/student/:studentId/status/:status
export const getEnrollmentsByStudentAndStatus = (studentId, status) =>
  api.get(`/enrollments/student/${studentId}/status/${status}`)

// GET /api/enrollments/date-range?from=2024-01-01&to=2024-12-31
export const getEnrollmentsByDateRange = (from, to) =>
  api.get('/enrollments/date-range', { params: { from, to } })

// GET /api/enrollments/grade?min=70
export const getEnrollmentsByMinGrade = (min) =>
  api.get('/enrollments/grade', { params: { min } })

// POST /api/enrollments/enroll?studentId=1&courseId=2
export const enrollStudent = (studentId, courseId) =>
  api.post('/enrollments/enroll', null, { params: { studentId, courseId } })

// PATCH /api/enrollments/:id/grade?value=85
export const gradeEnrollment = (id, value) =>
  api.patch(`/enrollments/${id}/grade`, null, { params: { value } })

// PATCH /api/enrollments/:id/drop
export const dropEnrollment = (id) =>
  api.patch(`/enrollments/${id}/drop`)

// DELETE /api/enrollments/:id
export const deleteEnrollment = (id) =>
  api.delete(`/enrollments/${id}`)
