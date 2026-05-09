import { useState, useEffect } from 'react'
import Table from '../components/ui/Table'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import Modal from '../components/ui/Modal'
import Alert from '../components/ui/Alert'
import Input from '../components/ui/Input'
import Dropdown from '../components/ui/Dropdown'
import { Form, FormGroup } from '../components/ui/Form'
import { Avatar } from '../components/ui/Avatar'
import PageHeader from '../components/ui/PageHeader'
import { FiPlus, FiEdit2, FiTrash2 } from 'react-icons/fi'
import { getAllTeachers, createTeacher, updateTeacher, deleteTeacher } from '../api/teacherApi'
import { getAllDepartments } from '../api/departmentApi'

const statusVariant = { ACTIVE: 'success', ON_LEAVE: 'warning', RETIRED: 'neutral' }
const statusOptions  = [{ value: 'ACTIVE', label: 'Active' }, { value: 'ON_LEAVE', label: 'On Leave' }, { value: 'RETIRED', label: 'Retired' }]
const empty = { firstName: '', lastName: '', email: '', status: '', department: { id: '' } }

const columns = [
  {
    key: 'name', label: 'Teacher', sortable: true,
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
  { key: 'department', label: 'Department', render: (row) => row.department?.name ?? '—' },
  {
    key: 'status', label: 'Status', sortable: true,
    render: (row) => <Badge variant={statusVariant[row.status]} dot>{row.status}</Badge>,
  },
]

export default function TeachersPage() {
  const [teachers,    setTeachers]    = useState([])
  const [departments, setDepartments] = useState([])
  const [loading,     setLoading]     = useState(true)
  const [error,       setError]       = useState(null)
  const [success,     setSuccess]     = useState(null)
  const [modalOpen,   setModalOpen]   = useState(false)
  const [editTarget,  setEditTarget]  = useState(null)
  const [form,        setForm]        = useState(empty)
  const [saving,      setSaving]      = useState(false)

  function fetchAll() {
    setLoading(true)
    Promise.all([getAllTeachers(), getAllDepartments()])
      .then(([t, d]) => { setTeachers(t.data); setDepartments(d.data) })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }

  useEffect(() => { fetchAll() }, [])

  function openCreate() { setEditTarget(null); setForm(empty); setModalOpen(true) }
  function openEdit(t) {
    setEditTarget(t)
    setForm({ firstName: t.firstName, lastName: t.lastName, email: t.email, status: t.status, department: { id: t.department?.id ?? '' } })
    setModalOpen(true)
  }

  function handleSave() {
    setSaving(true)
    const call = editTarget ? updateTeacher(editTarget.id, form) : createTeacher(form)
    call
      .then(() => { setSuccess(editTarget ? 'Teacher updated.' : 'Teacher created.'); setModalOpen(false); fetchAll() })
      .catch(err => setError(err.message))
      .finally(() => setSaving(false))
  }

  function handleDelete(t) {
    if (!window.confirm(`Delete ${t.firstName}?`)) return
    deleteTeacher(t.id).then(() => { setSuccess('Teacher deleted.'); fetchAll() }).catch(err => setError(err.message))
  }

  function handleChange(e) { setForm(f => ({ ...f, [e.target.name]: e.target.value })) }

  const deptOptions = departments.map(d => ({ value: d.id, label: d.name }))

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Teachers"
        subtitle="Manage all teaching staff."
        breadcrumbs={[{ label: 'Dashboard', href: '/dashboard' }, { label: 'Teachers' }]}
        actions={<Button onClick={openCreate}><FiPlus /> Add Teacher</Button>}
      />
      {error   && <Alert variant="danger"  dismissible title="Error">{error}</Alert>}
      {success && <Alert variant="success" dismissible>{success}</Alert>}

      <Table columns={columns} data={teachers} loading={loading} searchable emptyMessage="No teachers found."
        actions={(row) => (
          <div className="flex justify-end gap-2">
            <Button iconOnly variant="ghost" size="sm" onClick={() => openEdit(row)}><FiEdit2 /></Button>
            <Button iconOnly variant="ghost" size="sm" onClick={() => handleDelete(row)}><FiTrash2 /></Button>
          </div>
        )}
      />

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editTarget ? 'Edit Teacher' : 'Add Teacher'}
        footer={<><Button variant="ghost" onClick={() => setModalOpen(false)}>Cancel</Button><Button loading={saving} onClick={handleSave}>{editTarget ? 'Save Changes' : 'Create Teacher'}</Button></>}
      >
        <Form onSubmit={e => { e.preventDefault(); handleSave() }}>
          <FormGroup cols={2}>
            <Input label="First Name" name="firstName" value={form.firstName} onChange={handleChange} placeholder="e.g. Marie" />
            <Input label="Last Name"  name="lastName"  value={form.lastName}  onChange={handleChange} placeholder="e.g. Uwimana" />
          </FormGroup>
          <Input label="Email" name="email" type="email" value={form.email} onChange={handleChange} placeholder="teacher@school.rw" fullWidth />
          <FormGroup cols={2}>
            <Dropdown label="Status"     name="status"     options={statusOptions} value={form.status}           onChange={handleChange} />
            <Dropdown label="Department" name="department" options={deptOptions}   value={form.department?.id}
              onChange={e => setForm(f => ({ ...f, department: { id: e.target.value } }))} />
          </FormGroup>
        </Form>
      </Modal>
    </div>
  )
}
