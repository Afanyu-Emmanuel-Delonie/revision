import { useState, useEffect } from 'react'
import Table from '../components/ui/Table'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import Modal from '../components/ui/Modal'
import Alert from '../components/ui/Alert'
import Input from '../components/ui/Input'
import Dropdown from '../components/ui/Dropdown'
import { Form, FormGroup } from '../components/ui/Form'
import PageHeader from '../components/ui/PageHeader'
import { FiPlus, FiEdit2, FiTrash2 } from 'react-icons/fi'
import { getAllLocations, createLocation, updateLocation, deleteLocation } from '../api/locationApi'

const typeVariant = { PROVINCE: 'primary', DISTRICT: 'info', SECTOR: 'warning', VILLAGE: 'neutral' }
const typeOptions  = [
  { value: 'PROVINCE', label: 'Province' },
  { value: 'DISTRICT', label: 'District' },
  { value: 'SECTOR',   label: 'Sector'   },
  { value: 'VILLAGE',  label: 'Village'  },
]
const empty = { name: '', type: '', parent: { id: '' } }

const columns = [
  { key: 'name', label: 'Name', sortable: true },
  {
    key: 'type', label: 'Type', sortable: true,
    render: (row) => <Badge variant={typeVariant[row.type]}>{row.type}</Badge>,
  },
  { key: 'parent', label: 'Parent', render: (row) => row.parent?.name ?? <span className="text-[var(--text-muted)]">—</span> },
]

export default function LocationsPage() {
  const [locations,  setLocations]  = useState([])
  const [loading,    setLoading]    = useState(true)
  const [error,      setError]      = useState(null)
  const [success,    setSuccess]    = useState(null)
  const [modalOpen,  setModalOpen]  = useState(false)
  const [editTarget, setEditTarget] = useState(null)
  const [form,       setForm]       = useState(empty)
  const [saving,     setSaving]     = useState(false)

  function fetchAll() {
    setLoading(true)
    getAllLocations()
      .then(res => setLocations(res.data))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }

  useEffect(() => { fetchAll() }, [])

  function openCreate() { setEditTarget(null); setForm(empty); setModalOpen(true) }
  function openEdit(loc) {
    setEditTarget(loc)
    setForm({ name: loc.name, type: loc.type, parent: { id: loc.parent?.id ?? '' } })
    setModalOpen(true)
  }

  function handleSave() {
    setSaving(true)
    const payload = { ...form, parent: form.parent?.id ? form.parent : null }
    const call = editTarget ? updateLocation(editTarget.id, payload) : createLocation(payload)
    call
      .then(() => { setSuccess(editTarget ? 'Location updated.' : 'Location created.'); setModalOpen(false); fetchAll() })
      .catch(err => setError(err.message))
      .finally(() => setSaving(false))
  }

  function handleDelete(loc) {
    if (!window.confirm(`Delete ${loc.name}?`)) return
    deleteLocation(loc.id).then(() => { setSuccess('Location deleted.'); fetchAll() }).catch(err => setError(err.message))
  }

  function handleChange(e) { setForm(f => ({ ...f, [e.target.name]: e.target.value })) }

  // only show locations that can be parents (not villages)
  const parentOptions = locations
    .filter(l => l.type !== 'VILLAGE')
    .map(l => ({ value: l.id, label: `${l.name} (${l.type})` }))

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Locations"
        subtitle="Province → District → Sector → Village hierarchy."
        breadcrumbs={[{ label: 'Dashboard', href: '/dashboard' }, { label: 'Locations' }]}
        actions={<Button onClick={openCreate}><FiPlus /> Add Location</Button>}
      />
      {error   && <Alert variant="danger"  dismissible title="Error">{error}</Alert>}
      {success && <Alert variant="success" dismissible>{success}</Alert>}

      <Table columns={columns} data={locations} loading={loading} searchable emptyMessage="No locations found."
        actions={(row) => (
          <div className="flex justify-end gap-2">
            <Button iconOnly variant="ghost" size="sm" onClick={() => openEdit(row)}><FiEdit2 /></Button>
            <Button iconOnly variant="ghost" size="sm" onClick={() => handleDelete(row)}><FiTrash2 /></Button>
          </div>
        )}
      />

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editTarget ? 'Edit Location' : 'Add Location'}
        footer={<><Button variant="ghost" onClick={() => setModalOpen(false)}>Cancel</Button><Button loading={saving} onClick={handleSave}>{editTarget ? 'Save Changes' : 'Create'}</Button></>}
      >
        <Form onSubmit={e => { e.preventDefault(); handleSave() }}>
          <FormGroup cols={2}>
            <Input label="Name" name="name" value={form.name} onChange={handleChange} placeholder="e.g. Kigali" />
            <Dropdown label="Type" name="type" options={typeOptions} value={form.type} onChange={handleChange} />
          </FormGroup>
          <Dropdown
            label="Parent Location (leave empty for Province)"
            options={parentOptions}
            value={form.parent?.id}
            onChange={e => setForm(f => ({ ...f, parent: { id: e.target.value } }))}
            fullWidth
          />
        </Form>
      </Modal>
    </div>
  )
}
