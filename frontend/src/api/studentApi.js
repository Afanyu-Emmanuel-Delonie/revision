import api from './axios'

export const getStudents        = ()           => api.get('/students')
export const getStudent         = (id)         => api.get(`/students/${id}`)
export const searchStudents     = (lastName)   => api.get(`/students/search?lastName=${lastName}`)
export const createStudent      = (data)       => api.post('/students', data)
export const updateStudent      = (id, data)   => api.put(`/students/${id}`, data)
export const deleteStudent      = (id)         => api.delete(`/students/${id}`)
