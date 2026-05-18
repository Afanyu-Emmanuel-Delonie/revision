import api from './axios'

export const getAcademicUnits       = ()         => api.get('/academic-units')
export const getAcademicUnit        = (id)       => api.get(`/academic-units/${id}`)
export const getRootUnits           = ()         => api.get('/academic-units/roots')
export const getChildUnits          = (id)       => api.get(`/academic-units/${id}/children`)
export const createAcademicUnit     = (data)     => api.post('/academic-units', data)
export const updateAcademicUnit     = (id, data) => api.put(`/academic-units/${id}`, data)
export const deleteAcademicUnit     = (id)       => api.delete(`/academic-units/${id}`)
