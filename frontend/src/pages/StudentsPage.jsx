import { useState, useEffect } from 'react'
import Table from '../components/ui/Table'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import Modal from '../components/ui/Modal'
import Alert from '../components/ui/Alert'
import Input from '../components/ui/Input'
import Dropdown from '../components/ui/Dropdown'
import { Form, FormGroup, FormActions } from '../components/ui/Form'
import { Avatar } from '../components/ui/Avatar'
import PageHeader from '../components/ui/PageHeader'
import { FiPlus, FiEdit2, FiTrash2 } from 'react-icons/fi'
import {
  getAllStudents,
  createStudent,
  updateStudent,
  deleteStudent,
} from '../api/studentApi'

const statusOptions = [
  { value: 'ACTIVE',    label: 'Active'    },
  { value: 'SUSPENDED', label: 'Suspended' },
  { value: 'GRADUATED', label: 'Graduated' },
]

const statusVariant = { ACTIVE: 'success', SUSPENDED: 'warning', GRADUATED: 'primary' }

const empty = { firstName: '', lastName: '', email: '', dateOfBirth: '', status: '' }

const columns = [
  {
    key: 'name',
    label: 'Student',
    sortable: true,
    render: (row) => (
      <div className="flex items-center gap-3">
        <Avatar name={`${row.firstName} ${row.lastName}`} size="sm" />
        <div>
          <p className="font-medium text-[var(--text-heading)]">{row.firstName} {row.lastName}</p>
          <p className="text-xs text-[var(--text-muted)]">{row.email}</p>
        </div>
      </div>
    ),
  },
  {
    key: 'status',
    label: 'Status',
    sortable: true,
    render: (row) => <Badge variant={statusVariant[row.status]} dot>{row.status}</Badge>,
  },
  { key: 'dateOfBirth', label: 'Date of Birth', sortable: true },
]

export default function StudentsPage() {
  const [students, setStudents] = useState([])
  const [loading,  setLoading]  = useState(true)
  const [error,    setError]    = useState(null)
  const [success,  setSuccess]  = useState(null)

  // modal state
  const [modalOpen,  setModalOpen]  = useState(false)
  const [editTarget, setEditTarget] = useState(null)  // null = create, object = edit
  const [form,       setForm]       = useState(empty)
  const [saving,     setSaving]     = useState(false)

  // ── FETCH ALL ──────────────────────────────────────────────────
  function fetchStudents() {
    setLoading(true)
    getAllStudents()
      .then(res => setStudents(res.data))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }

  useEffect(() => { fetchStudents() }, [])

  // ── OPEN MODAL ─────────────────────────────────────────────────
  function openCreate() {
    setEditTarget(null)
    setForm(empty)
    setModalOpen(true)
  }

  function openEdit(student) {
    setEditTarget(student)
    setForm({
      firstName:   student.firstName,
      lastName:    student.lastName,
      email:       student.email,
      dateOfBirth: student.dateOfBirth ?? '',
      status:      student.status,
    })
    setModalOpen(true)
  }

  // ── SAVE (create or update) ────────────────────────────────────
  function handleSave() {
    setSaving(true)
    const call = editTarget
      ? updateStudent(editTarget.id, form)   // PUT
      : createStudent(form)                  // POST

    call
      .then(() => {
        setSuccess(editTarget ? 'Student updated.' : 'Student created.')
        setModalOpen(false)
        fetchStudents()
      })
      .catch(err => setError(err.message))
      .finally(() => setSaving(false))
  }

  // ── DELETE ─────────────────────────────────────────────────────
  function handleDelete(student) {
    if (!window.confirm(`Delete ${student.firstName}?`)) return
    deleteStudent(student.id)
      .then(() => { setSuccess('Student deleted.'); fetchStudents() })
      .catch(err => setError(err.message))
  }

  function handleChange(e) {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Students"
        subtitle="Manage all enrolled students."
        breadcrumbs={[{ label: 'Dashboard', href: '/dashboard' }, { label: 'Students' }]}
        actions={<Button onClick={openCreate}><FiPlus /> Add Student</Button>}
      />

      {error   && <Alert variant="danger"  dismissible title="Error">{error}</Alert>}
      {success && <Alert variant="success" dismissible>{success}</Alert>}

      <Table
        columns={columns}
        data={students}
        loading={loading}
        searchable
        emptyMessage="No students found."
        actions={(row) => (
          <div className="flex items-center justify-end gap-2">
            <Button iconOnly variant="ghost" size="sm" onClick={() => openEdit(row)}><FiEdit2 /></Button>
            <Button iconOnly variant="ghost" size="sm" onClick={() => handleDelete(row)}><FiTrash2 /></Button>
          </div>
        )}
      />

      {/* Create / Edit Modal */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editTarget ? 'Edit Student' : 'Add Student'}
        footer={
          <>
            <Button variant="ghost" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button loading={saving} onClick={handleSave}>
              {editTarget ? 'Save Changes' : 'Create Student'}
            </Button>
          </>
        }
      >
        <Form onSubmit={e => { e.preventDefault(); handleSave() }}>
          <FormGroup cols={2}>
            <Input label="First Name" name="firstName" value={form.firstName} onChange={handleChange} placeholder="e.g. Jean" />
            <Input label="Last Name"  name="lastName"  value={form.lastName}  onChange={handleChange} placeholder="e.g. Mutabazi" />
          </FormGroup>
          <Input label="Email" name="email" type="email" value={form.email} onChange={handleChange} placeholder="student@school.rw" fullWidth />
          <FormGroup cols={2}>
            <Input label="Date of Birth" name="dateOfBirth" type="date" value={form.dateOfBirth} onChange={handleChange} />
            <Dropdown label="Status" name="status" options={statusOptions} value={form.status} onChange={handleChange} />
          </FormGroup>
        </Form>
      </Modal>
    </div>
  )
}
