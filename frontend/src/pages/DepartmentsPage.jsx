import { useState, useEffect } from 'react'
import Table from '../components/ui/Table'
import Button from '../components/ui/Button'
import Modal from '../components/ui/Modal'
import Alert from '../components/ui/Alert'
import Input from '../components/ui/Input'
import { Form, FormGroup } from '../components/ui/Form'
import PageHeader from '../components/ui/PageHeader'
import { FiPlus, FiEdit2, FiTrash2 } from 'react-icons/fi'
import { getAllDepartments, createDepartment, updateDepartment, deleteDepartment } from '../api/departmentApi'

const columns = [
  { key: 'name', label: 'Name', sortable: true },
  { key: 'code', label: 'Code', sortable: true },
]

const empty = { name: '', code: '' }

export default function DepartmentsPage() {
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
    getAllDepartments()
      .then(res => setDepartments(res.data))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }

  useEffect(() => { fetchAll() }, [])

  function openCreate() { setEditTarget(null); setForm(empty); setModalOpen(true) }
  function openEdit(d) { setEditTarget(d); setForm({ name: d.name, code: d.code }); setModalOpen(true) }

  function handleSave() {
    setSaving(true)
    const call = editTarget ? updateDepartment(editTarget.id, form) : createDepartment(form)
    call
      .then(() => { setSuccess(editTarget ? 'Department updated.' : 'Department created.'); setModalOpen(false); fetchAll() })
      .catch(err => setError(err.message))
      .finally(() => setSaving(false))
  }

  function handleDelete(d) {
    if (!window.confirm(`Delete ${d.name}?`)) return
    deleteDepartment(d.id).then(() => { setSuccess('Department deleted.'); fetchAll() }).catch(err => setError(err.message))
  }

  function handleChange(e) { setForm(f => ({ ...f, [e.target.name]: e.target.value })) }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Departments"
        subtitle="Manage school departments."
        breadcrumbs={[{ label: 'Dashboard', href: '/dashboard' }, { label: 'Departments' }]}
        actions={<Button onClick={openCreate}><FiPlus /> Add Department</Button>}
      />
      {error   && <Alert variant="danger"  dismissible title="Error">{error}</Alert>}
      {success && <Alert variant="success" dismissible>{success}</Alert>}

      <Table columns={columns} data={departments} loading={loading} searchable emptyMessage="No departments found."
        actions={(row) => (
          <div className="flex justify-end gap-2">
            <Button iconOnly variant="ghost" size="sm" onClick={() => openEdit(row)}><FiEdit2 /></Button>
            <Button iconOnly variant="ghost" size="sm" onClick={() => handleDelete(row)}><FiTrash2 /></Button>
          </div>
        )}
      />

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editTarget ? 'Edit Department' : 'Add Department'}
        footer={<><Button variant="ghost" onClick={() => setModalOpen(false)}>Cancel</Button><Button loading={saving} onClick={handleSave}>{editTarget ? 'Save Changes' : 'Create'}</Button></>}
      >
        <Form onSubmit={e => { e.preventDefault(); handleSave() }}>
          <FormGroup cols={2}>
            <Input label="Name" name="name" value={form.name} onChange={handleChange} placeholder="e.g. Computer Science" />
            <Input label="Code" name="code" value={form.code} onChange={handleChange} placeholder="e.g. CS" />
          </FormGroup>
        </Form>
      </Modal>
    </div>
  )
}
