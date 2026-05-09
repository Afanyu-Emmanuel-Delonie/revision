import api from './axios'

// ─────────────────────────────────────────────────────────────────
// COURSE API
// Base URL: /api/courses
// ─────────────────────────────────────────────────────────────────

// GET /api/courses
export const getAllCourses = () =>
  api.get('/courses')

// GET /api/courses/:id
export const getCourseById = (id) =>
  api.get(`/courses/${id}`)

// GET /api/courses/department/:departmentId
export const getCoursesByDepartment = (departmentId) =>
  api.get(`/courses/department/${departmentId}`)

// GET /api/courses/teacher/:teacherId
export const getCoursesByTeacher = (teacherId) =>
  api.get(`/courses/teacher/${teacherId}`)

// GET /api/courses/status/:status
// status: ACTIVE | INACTIVE
export const getCoursesByStatus = (status) =>
  api.get(`/courses/status/${status}`)

// GET /api/courses/filter?departmentId=1&status=ACTIVE
export const filterCourses = (departmentId, status) =>
  api.get('/courses/filter', { params: { departmentId, status } })

// GET /api/courses/credits?min=3
export const getCoursesByMinCredits = (min) =>
  api.get('/courses/credits', { params: { min } })

// GET /api/courses/search?title=programming
export const searchCourses = (title) =>
  api.get('/courses/search', { params: { title } })

// POST /api/courses
// body: { title, code, credits, status, department: { id }, teacher: { id } }
export const createCourse = (courseData) =>
  api.post('/courses', courseData)

// PUT /api/courses/:id
export const updateCourse = (id, courseData) =>
  api.put(`/courses/${id}`, courseData)

// DELETE /api/courses/:id
export const deleteCourse = (id) =>
  api.delete(`/courses/${id}`)
