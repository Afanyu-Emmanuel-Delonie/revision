import api from './axios'

// ─────────────────────────────────────────────────────────────────
// LOCATION API
// Base URL: /api/locations
// Self-referencing: Province → District → Sector → Village
// ─────────────────────────────────────────────────────────────────

// GET /api/locations
export const getAllLocations = () =>
  api.get('/locations')

// GET /api/locations/:id
export const getLocationById = (id) =>
  api.get(`/locations/${id}`)

// GET /api/locations/provinces  — top-level only
export const getProvinces = () =>
  api.get('/locations/provinces')

// GET /api/locations/type/:type
// type: PROVINCE | DISTRICT | SECTOR | VILLAGE
export const getLocationsByType = (type) =>
  api.get(`/locations/type/${type}`)

// GET /api/locations/:id/children  — direct children of a location
export const getLocationChildren = (id) =>
  api.get(`/locations/${id}/children`)

// POST /api/locations
// body: { name, type, parent: { id } }   — omit parent for provinces
export const createLocation = (locationData) =>
  api.post('/locations', locationData)

// PUT /api/locations/:id
export const updateLocation = (id, locationData) =>
  api.put(`/locations/${id}`, locationData)

// DELETE /api/locations/:id
export const deleteLocation = (id) =>
  api.delete(`/locations/${id}`)
