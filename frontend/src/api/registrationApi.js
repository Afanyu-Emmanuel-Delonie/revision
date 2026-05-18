import api from './axios'

export const getRegistrations         = ()               => api.get('/registrations')
export const getRegistration          = (id)             => api.get(`/registrations/${id}`)
export const getRegistrationsByStudent= (studentId)      => api.get(`/registrations/student/${studentId}`)
export const getRegistrationsBySemester=(semester)       => api.get(`/registrations/semester/${semester}`)
export const createRegistration       = (studentId, data)=> api.post(`/registrations/student/${studentId}`, data)
export const updateRegistration       = (id, data)       => api.put(`/registrations/${id}`, data)
export const deleteRegistration       = (id)             => api.delete(`/registrations/${id}`)
