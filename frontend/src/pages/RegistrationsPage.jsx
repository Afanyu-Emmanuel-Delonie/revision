import { useState, useEffect } from 'react'
import { FiPlus, FiEdit2, FiTrash2 } from 'react-icons/fi'
import { getRegistrations, createRegistration, updateRegistration, deleteRegistration } from '../api/registrationApi'
import { getStudents } from '../api/studentApi'
import { Table } from '../components/Table'
import { Modal } from '../components/Modal'
import { FormGroup } from '../components/Form'
import { Input, Dropdown } from '../components/Fields'
import { BtnPrimary, BtnGhost, BtnIcon } from '../components/Button'
import { Alert } from '../components/Status'

const empty = { registrationDate: '', semester: '', studentId: '' }

export default function RegistrationsPage() {
  const [registrations, setRegistrations] = useState([])
  const [students,      setStudents]      = useState([])
  const [loading,       setLoading]       = useState(true)
  const [error,         setError]         = useState(null)
  const [modalOpen,     setModalOpen]     = useState(false)
  const [editTarget,    setEditTarget]    = useState(null)
  const [form,          setForm]          = useState(empty)
  const [saving,        setSaving]        = useState(false)

  function fetch() {
    setLoading(true)
    Promise.all([getRegistrations(), getStudents()])
      .then(([reg, stu]) => { setRegistrations(reg.data); setStudents(stu.data) })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }
  useEffect(() => { fetch() }, [])

  function openCreate() { setEditTarget(null); setForm(empty); setModalOpen(true) }
  function openEdit(row) {
    setEditTarget(row)
    setForm({ registrationDate: row.registrationDate, semester: row.semester, studentId: row.student?.id ?? '' })
    setModalOpen(true)
  }
  function handleChange(e) { setForm(f => ({ ...f, [e.target.name]: e.target.value })) }

  function handleSave() {
    setSaving(true)
    const call = editTarget
      ? updateRegistration(editTarget.id, { registrationDate: form.registrationDate, semester: form.semester })
      : createRegistration(form.studentId, { registrationDate: form.registrationDate, semester: form.semester })
    call.then(() => { setModalOpen(false); fetch() })
        .catch(err => setError(err.message))
        .finally(() => setSaving(false))
  }

  function handleDelete(row) {
    if (!window.confirm('Delete this registration?')) return
    deleteRegistration(row.id).then(() => fetch()).catch(err => setError(err.message))
  }

  const studentOptions = students.map(s => ({ value: s.id, label: `${s.firstName} ${s.lastName}` }))

  const columns = [
    { key: 'id',               label: 'ID' },
    { key: 'semester',         label: 'Semester', sortable: true },
    { key: 'registrationDate', label: 'Date',     sortable: true },
    { key: 'student',          label: 'Student',  render: row => row.student ? `${row.student.firstName} ${row.student.lastName}` : '—' },
  ]

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-[#000]">Registrations</h1>
          <p className="text-sm text-[#444] mt-0.5">Manage student registrations</p>
        </div>
        <BtnPrimary onClick={openCreate}><FiPlus size={14}/> Add Registration</BtnPrimary>
      </div>

      {error && <Alert variant="danger" title="Error" dismissible>{error}</Alert>}

      <Table
        columns={columns}
        data={registrations}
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
        title={editTarget ? 'Edit Registration' : 'Add Registration'}
        footer={
          <>
            <BtnGhost onClick={() => setModalOpen(false)}>Cancel</BtnGhost>
            <BtnPrimary loading={saving} onClick={handleSave}>Save</BtnPrimary>
          </>
        }
      >
        <div className="flex flex-col gap-4">
          {!editTarget && (
            <Dropdown label="Student" name="studentId" value={form.studentId} onChange={handleChange} options={studentOptions} fullWidth/>
          )}
          <FormGroup cols={2}>
            <Input label="Registration Date" name="registrationDate" type="date" value={form.registrationDate} onChange={handleChange}/>
            <Input label="Semester"          name="semester"         value={form.semester}         onChange={handleChange} placeholder="e.g. SEM1-2024"/>
          </FormGroup>
        </div>
      </Modal>
    </div>
  )
}
