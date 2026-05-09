import api from './axios'

export const getAllDepartments  = ()         => api.get('/departments')
export const getDepartmentById  = (id)       => api.get(`/departments/${id}`)
export const getDepartmentByCode = (code)    => api.get(`/departments/code/${code}`)
export const searchDepartments  = (name)     => api.get('/departments/search', { params: { name } })
export const createDepartment   = (data)     => api.post('/departments', data)
export const updateDepartment   = (id, data) => api.put(`/departments/${id}`, data)
export const deleteDepartment   = (id)       => api.delete(`/departments/${id}`)
