import { useState, useEffect } from 'react'
import Table from '../components/ui/Table'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import Modal from '../components/ui/Modal'
import Alert from '../components/ui/Alert'
import Input from '../components/ui/Input'
import Dropdown from '../components/ui/Dropdown'
import { Form, FormGroup, FormActions } from '../components/ui/Form'
import PageHeader from '../components/ui/PageHeader'
import { FiPlus, FiEdit2, FiTrash2 } from 'react-icons/fi'
import { getAllCourses, createCourse, updateCourse, deleteCourse } from '../api/courseApi'
import { getAllDepartments } from '../api/departmentApi'
import { getAllTeachers } from '../api/teacherApi'

const statusVariant = { ACTIVE: 'success', INACTIVE: 'neutral' }
const empty = { title: '', code: '', credits: '', status: '', department: { id: '' }, teacher: { id: '' } }

const columns = [
  { key: 'title',   label: 'Title',    sortable: true },
  { key: 'code',    label: 'Code',     sortable: true },
  { key: 'credits', label: 'Credits',  sortable: true },
  {
    key: 'status', label: 'Status', sortable: true,
    render: (row) => <Badge variant={statusVariant[row.status]} dot>{row.status}</Badge>,
  },
  {
    key: 'department', label: 'Department',
    render: (row) => row.department?.name ?? '—',
  },
  {
    key: 'teacher', label: 'Teacher',
    render: (row) => row.teacher ? `${row.teacher.firstName} ${row.teacher.lastName}` : '—',
  },
]

export default function CoursesPage() {
  const [courses,     setCourses]     = useState([])
  const [departments, setDepartments] = useState([])
  const [teachers,    setTeachers]    = useState([])
  const [loading,     setLoading]     = useState(true)
  const [error,       setError]       = useState(null)
  const [success,     setSuccess]     = useState(null)
  const [modalOpen,   setModalOpen]   = useState(false)
  const [editTarget,  setEditTarget]  = useState(null)
  const [form,        setForm]        = useState(empty)
  const [saving,      setSaving]      = useState(false)

  function fetchAll() {
    setLoading(true)
    Promise.all([getAllCourses(), getAllDepartments(), getAllTeachers()])
      .then(([c, d, t]) => { setCourses(c.data); setDepartments(d.data); setTeachers(t.data) })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }

  useEffect(() => { fetchAll() }, [])

  function openCreate() { setEditTarget(null); setForm(empty); setModalOpen(true) }
  function openEdit(c) {
    setEditTarget(c)
    setForm({ title: c.title, code: c.code, credits: c.credits, status: c.status, department: { id: c.department?.id ?? '' }, teacher: { id: c.teacher?.id ?? '' } })
    setModalOpen(true)
  }

  function handleSave() {
    setSaving(true)
    const payload = { ...form, credits: Number(form.credits) }
    const call = editTarget ? updateCourse(editTarget.id, payload) : createCourse(payload)
    call
      .then(() => { setSuccess(editTarget ? 'Course updated.' : 'Course created.'); setModalOpen(false); fetchAll() })
      .catch(err => setError(err.message))
      .finally(() => setSaving(false))
  }

  function handleDelete(c) {
    if (!window.confirm(`Delete ${c.title}?`)) return
    deleteCourse(c.id).then(() => { setSuccess('Course deleted.'); fetchAll() }).catch(err => setError(err.message))
  }

  function handleChange(e) { setForm(f => ({ ...f, [e.target.name]: e.target.value })) }

  const deptOptions    = departments.map(d => ({ value: d.id, label: d.name }))
  const teacherOptions = teachers.map(t => ({ value: t.id, label: `${t.firstName} ${t.lastName}` }))
  const statusOptions  = [{ value: 'ACTIVE', label: 'Active' }, { value: 'INACTIVE', label: 'Inactive' }]

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Courses"
        subtitle="Manage all school courses."
        breadcrumbs={[{ label: 'Dashboard', href: '/dashboard' }, { label: 'Courses' }]}
        actions={<Button onClick={openCreate}><FiPlus /> Add Course</Button>}
      />
      {error   && <Alert variant="danger"  dismissible title="Error">{error}</Alert>}
      {success && <Alert variant="success" dismissible>{success}</Alert>}

      <Table columns={columns} data={courses} loading={loading} searchable emptyMessage="No courses found."
        actions={(row) => (
          <div className="flex justify-end gap-2">
            <Button iconOnly variant="ghost" size="sm" onClick={() => openEdit(row)}><FiEdit2 /></Button>
            <Button iconOnly variant="ghost" size="sm" onClick={() => handleDelete(row)}><FiTrash2 /></Button>
          </div>
        )}
      />

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editTarget ? 'Edit Course' : 'Add Course'}
        footer={<><Button variant="ghost" onClick={() => setModalOpen(false)}>Cancel</Button><Button loading={saving} onClick={handleSave}>{editTarget ? 'Save Changes' : 'Create Course'}</Button></>}
      >
        <Form onSubmit={e => { e.preventDefault(); handleSave() }}>
          <FormGroup cols={2}>
            <Input label="Title" name="title" value={form.title} onChange={handleChange} placeholder="e.g. Calculus I" />
            <Input label="Code"  name="code"  value={form.code}  onChange={handleChange} placeholder="e.g. MATH201" />
          </FormGroup>
          <FormGroup cols={3}>
            <Input label="Credits" name="credits" type="number" value={form.credits} onChange={handleChange} />
            <Dropdown label="Status" name="status" options={statusOptions} value={form.status} onChange={handleChange} />
            <Dropdown label="Department" name="department" options={deptOptions} value={form.department?.id}
              onChange={e => setForm(f => ({ ...f, department: { id: e.target.value } }))} />
          </FormGroup>
          <Dropdown label="Teacher" name="teacher" options={teacherOptions} value={form.teacher?.id}
            onChange={e => setForm(f => ({ ...f, teacher: { id: e.target.value } }))} fullWidth />
        </Form>
      </Modal>
    </div>
  )
}
