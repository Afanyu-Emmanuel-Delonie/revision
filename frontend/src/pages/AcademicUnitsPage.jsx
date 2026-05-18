import { useState, useEffect } from 'react'
import { FiPlus, FiEdit2, FiTrash2 } from 'react-icons/fi'
import { getAcademicUnits, createAcademicUnit, updateAcademicUnit, deleteAcademicUnit } from '../api/academicUnitApi'
import { Table } from '../components/Table'
import { Modal } from '../components/Modal'
import { FormGroup } from '../components/Form'
import { Input, Dropdown } from '../components/Fields'
import { BtnPrimary, BtnGhost, BtnIcon } from '../components/Button'
import { Alert } from '../components/Status'

const empty = { name: '', code: '', parentUnit: null }

export default function AcademicUnitsPage() {
  const [units,      setUnits]      = useState([])
  const [loading,    setLoading]    = useState(true)
  const [error,      setError]      = useState(null)
  const [modalOpen,  setModalOpen]  = useState(false)
  const [editTarget, setEditTarget] = useState(null)
  const [form,       setForm]       = useState(empty)
  const [saving,     setSaving]     = useState(false)

  function fetch() {
    setLoading(true)
    getAcademicUnits()
      .then(res => setUnits(res.data))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }
  useEffect(() => { fetch() }, [])

  function openCreate() { setEditTarget(null); setForm(empty); setModalOpen(true) }
  function openEdit(row) {
    setEditTarget(row)
    setForm({ name: row.name, code: row.code, parentUnit: row.parentUnit?.id ?? '' })
    setModalOpen(true)
  }
  function handleChange(e) { setForm(f => ({ ...f, [e.target.name]: e.target.value })) }

  function handleSave() {
    setSaving(true)
    const payload = {
      name: form.name,
      code: form.code,
      parentUnit: form.parentUnit ? { id: Number(form.parentUnit) } : null,
    }
    const call = editTarget ? updateAcademicUnit(editTarget.id, payload) : createAcademicUnit(payload)
    call.then(() => { setModalOpen(false); fetch() })
        .catch(err => setError(err.message))
        .finally(() => setSaving(false))
  }

  function handleDelete(row) {
    if (!window.confirm(`Delete "${row.name}"?`)) return
    deleteAcademicUnit(row.id).then(() => fetch()).catch(err => setError(err.message))
  }

  // exclude self from parent options when editing
  const parentOptions = units
    .filter(u => !editTarget || u.id !== editTarget.id)
    .map(u => ({ value: u.id, label: `${u.name} (${u.code})` }))

  const columns = [
    { key: 'name',       label: 'Name', sortable: true },
    { key: 'code',       label: 'Code', sortable: true },
    { key: 'parentUnit', label: 'Parent', render: row => row.parentUnit ? `${row.parentUnit.name} (${row.parentUnit.code})` : <span className="text-[#888]">Root</span> },
  ]

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-[#000]">Academic Units</h1>
          <p className="text-sm text-[#444] mt-0.5">Faculties, departments, and programs — self-referencing tree</p>
        </div>
        <BtnPrimary onClick={openCreate}><FiPlus size={14}/> Add Unit</BtnPrimary>
      </div>

      {error && <Alert variant="danger" title="Error" dismissible>{error}</Alert>}

      <Table
        columns={columns}
        data={units}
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
        title={editTarget ? 'Edit Academic Unit' : 'Add Academic Unit'}
        footer={
          <>
            <BtnGhost onClick={() => setModalOpen(false)}>Cancel</BtnGhost>
            <BtnPrimary loading={saving} onClick={handleSave}>Save</BtnPrimary>
          </>
        }
      >
        <div className="flex flex-col gap-4">
          <FormGroup cols={2}>
            <Input label="Name" name="name" value={form.name} onChange={handleChange} placeholder="e.g. Faculty of Science"/>
            <Input label="Code" name="code" value={form.code} onChange={handleChange} placeholder="e.g. FSC"/>
          </FormGroup>
          <Dropdown
            label="Parent Unit (optional)"
            name="parentUnit"
            value={form.parentUnit ?? ''}
            onChange={handleChange}
            options={parentOptions}
            placeholder="None — this is a root unit"
            fullWidth
          />
        </div>
      </Modal>
    </div>
  )
}
