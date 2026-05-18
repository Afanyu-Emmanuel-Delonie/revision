import { useState, useEffect } from 'react'
import { FiPlus, FiEdit2, FiTrash2 } from 'react-icons/fi'
import { getStudents, createStudent, updateStudent, deleteStudent } from '../api/studentApi'
import { Table } from '../components/Table'
import { Modal } from '../components/Modal'
import { Form, FormGroup, FormActions } from '../components/Form'
import { Input } from '../components/Fields'
import { BtnPrimary, BtnGhost, BtnDanger, BtnIcon } from '../components/Button'
import { Badge } from '../components/Status'
import { Alert } from '../components/Status'

const empty = { firstName: '', lastName: '', email: '', dateOfBirth: '' }

export default function StudentsPage() {
  const [students,   setStudents]   = useState([])
  const [loading,    setLoading]    = useState(true)
  const [error,      setError]      = useState(null)
  const [modalOpen,  setModalOpen]  = useState(false)
  const [editTarget, setEditTarget] = useState(null)
  const [form,       setForm]       = useState(empty)
  const [saving,     setSaving]     = useState(false)

  function fetch() {
    setLoading(true)
    getStudents()
      .then(res => setStudents(res.data))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }
  useEffect(() => { fetch() }, [])

  function openCreate() { setEditTarget(null); setForm(empty); setModalOpen(true) }
  function openEdit(row) { setEditTarget(row); setForm({ firstName: row.firstName, lastName: row.lastName, email: row.email, dateOfBirth: row.dateOfBirth ?? '' }); setModalOpen(true) }
  function handleChange(e) { setForm(f => ({ ...f, [e.target.name]: e.target.value })) }

  function handleSave() {
    setSaving(true)
    const call = editTarget ? updateStudent(editTarget.id, form) : createStudent(form)
    call.then(() => { setModalOpen(false); fetch() })
        .catch(err => setError(err.message))
        .finally(() => setSaving(false))
  }

  function handleDelete(row) {
    if (!window.confirm(`Delete ${row.firstName} ${row.lastName}?`)) return
    deleteStudent(row.id).then(() => fetch()).catch(err => setError(err.message))
  }

  const columns = [
    { key: 'firstName', label: 'First Name', sortable: true },
    { key: 'lastName',  label: 'Last Name',  sortable: true },
    { key: 'email',     label: 'Email' },
    { key: 'dateOfBirth', label: 'Date of Birth' },
  ]

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-[#000]">Students</h1>
          <p className="text-sm text-[#444] mt-0.5">Manage all students</p>
        </div>
        <BtnPrimary onClick={openCreate}><FiPlus size={14}/> Add Student</BtnPrimary>
      </div>

      {error && <Alert variant="danger" title="Error" dismissible>{error}</Alert>}

      <Table
        columns={columns}
        data={students}
        loading={loading}
        searchable
        actions={row => (
          <div className="flex justify-end gap-2">
            <BtnIcon variant="ghost" size="sm" onClick={() => openEdit(row)}><FiEdit2 size={14}/></BtnIcon>
            <BtnIcon variant="danger" size="sm" onClick={() => handleDelete(row)}><FiTrash2 size={14}/></BtnIcon>
          </div>
        )}
      />

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editTarget ? 'Edit Student' : 'Add Student'}
        footer={
          <>
            <BtnGhost onClick={() => setModalOpen(false)}>Cancel</BtnGhost>
            <BtnPrimary loading={saving} onClick={handleSave}>Save</BtnPrimary>
          </>
        }
      >
        <div className="flex flex-col gap-4">
          <FormGroup cols={2}>
            <Input label="First Name" name="firstName" value={form.firstName} onChange={handleChange} placeholder="Jean"/>
            <Input label="Last Name"  name="lastName"  value={form.lastName}  onChange={handleChange} placeholder="Mutabazi"/>
          </FormGroup>
          <Input label="Email"        name="email"       type="email" value={form.email}       onChange={handleChange} placeholder="jean@school.rw" fullWidth/>
          <Input label="Date of Birth" name="dateOfBirth" type="date" value={form.dateOfBirth} onChange={handleChange} fullWidth/>
        </div>
      </Modal>
    </div>
  )
}
