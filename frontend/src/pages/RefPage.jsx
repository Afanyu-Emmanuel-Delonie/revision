import { useState } from 'react'
import { FiCheck, FiCopy, FiChevronDown, FiChevronUp, FiMail, FiSearch, FiEdit2, FiTrash2, FiPlus } from 'react-icons/fi'
import { BtnPrimary, BtnSecondary, BtnOutline, BtnGhost, BtnDanger, BtnSuccess, BtnIcon } from '../components/Button'
import { Input, Dropdown } from '../components/Fields'
import { Badge, Alert } from '../components/Status'
import { PlainCard, HeaderCard, StatCard } from '../components/Card'
import { Table } from '../components/Table'
import { Modal } from '../components/Modal'
import { Form, FormGroup, FormActions } from '../components/Form'

// ── Code block with copy button ────────────────────────────────────
function CodeBlock({ code }) {
  const [copied, setCopied] = useState(false)
  function copy() {
    navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }
  return (
    <div className="relative rounded-lg overflow-hidden border border-[#333]">
      <button onClick={copy} className="absolute top-2 right-2 flex items-center gap-1 px-2 py-1 rounded text-xs bg-[#333] text-[#ccc] hover:bg-[#444] cursor-pointer">
        {copied ? <FiCheck size={11}/> : <FiCopy size={11}/>}
        {copied ? 'Copied' : 'Copy'}
      </button>
      <pre className="bg-[#1e1e1e] text-[#d4d4d4] text-xs p-4 pt-8 overflow-x-auto leading-relaxed whitespace-pre m-0">
        <code>{code}</code>
      </pre>
    </div>
  )
}

// ── Collapsible section ────────────────────────────────────────────
function Section({ id, title, description, preview, code }) {
  const [open, setOpen] = useState(false)
  return (
    <div id={id} className="bg-white border border-[#e4e4e7] rounded-xl overflow-hidden scroll-mt-6">
      <div className="px-5 py-4 border-b border-[#e4e4e7]">
        <h2 className="text-sm font-bold text-[#000]">{title}</h2>
        <p className="text-xs text-[#444] mt-0.5">{description}</p>
      </div>
      <div className="p-5">{preview}</div>
      <div className="border-t border-[#e4e4e7]">
        <button
          onClick={() => setOpen(o => !o)}
          className="w-full flex items-center justify-between px-5 py-3 text-xs font-semibold text-[#444] hover:bg-[#fafafa] cursor-pointer"
        >
          <span className="flex items-center gap-2"><FiCopy size={12}/> {open ? 'Hide code' : 'Show code'}</span>
          {open ? <FiChevronUp size={14}/> : <FiChevronDown size={14}/>}
        </button>
        {open && <div className="px-5 pb-5"><CodeBlock code={code}/></div>}
      </div>
    </div>
  )
}

// ── Sidebar nav links ──────────────────────────────────────────────
const sections = [
  { id: 'buttons',    label: 'Buttons'    },
  { id: 'fields',     label: 'Fields'     },
  { id: 'badge',      label: 'Badge'      },
  { id: 'alert',      label: 'Alert'      },
  { id: 'card',       label: 'Cards'      },
  { id: 'table',      label: 'Table'      },
  { id: 'modal',      label: 'Modal'      },
  { id: 'form',       label: 'Form'       },
  { id: 'api',        label: 'API'        },
]

// ── Code strings ───────────────────────────────────────────────────
const codeButtons = `import { BtnPrimary, BtnSecondary, BtnOutline, BtnGhost, BtnDanger, BtnSuccess, BtnIcon } from '../components/Button'
import { FiSearch } from 'react-icons/fi'

<BtnPrimary>Save</BtnPrimary>
<BtnSecondary>Secondary</BtnSecondary>
<BtnOutline>Cancel</BtnOutline>
<BtnGhost>Later</BtnGhost>
<BtnDanger>Delete</BtnDanger>
<BtnSuccess>Approve</BtnSuccess>
<BtnIcon variant="ghost"><FiSearch size={14}/></BtnIcon>

// sizes: size="sm" | "md" (default) | "lg"
// loading state: <BtnPrimary loading>Saving...</BtnPrimary>`

const codeFields = `import { Input, Dropdown } from '../components/Fields'

<Input label="Email" name="email" type="email" placeholder="jean@school.rw"/>
<Input label="Search" leftIcon={<FiSearch size={14}/>} placeholder="Search..."/>
<Input label="Error" state="error" helperText="This field is required."/>
<Input label="Success" state="success" helperText="Looks good!"/>

const options = [
  { value: 'ACTIVE',    label: 'Active'    },
  { value: 'SUSPENDED', label: 'Suspended' },
]
<Dropdown label="Status" name="status" options={options}/>
<Dropdown label="Error"  state="error" helperText="Required." options={options}/>

// fullWidth prop: <Input fullWidth/>`

const codeBadge = `import { Badge } from '../components/Status'

<Badge variant="success" dot>Active</Badge>
<Badge variant="warning" dot>Suspended</Badge>
<Badge variant="danger"  dot>Expelled</Badge>
<Badge variant="info"    dot>Pending</Badge>
<Badge variant="primary" dot>Graduated</Badge>
<Badge variant="neutral">Unknown</Badge>

// variants: success | warning | danger | info | primary | neutral
// dot prop adds colored dot before text`

const codeAlert = `import { Alert } from '../components/Status'

<Alert variant="success" title="Saved">Student saved successfully.</Alert>
<Alert variant="danger"  title="Error" dismissible>Something went wrong.</Alert>
<Alert variant="warning" title="Warning">Check your inputs.</Alert>
<Alert variant="info"    title="Note">Remember to refresh.</Alert>

// dismissible prop adds × button
// variants: success | danger | warning | info`

const codeCard = `import { PlainCard, HeaderCard, StatCard } from '../components/Card'
import { FiUsers } from 'react-icons/fi'

<PlainCard>Any content here</PlainCard>

<HeaderCard title="Students" subtitle="All enrolled" hoverable
  actions={<Badge variant="success">Active</Badge>}>
  Card body content
</HeaderCard>

<StatCard
  label="Total Students"
  value="1,284"
  icon={<FiUsers size={18}/>}
  trend={{ value: '+8%', up: true }}
/>`

const codeTable = `import { Table } from '../components/Table'
import { Badge } from '../components/Status'
import { BtnIcon } from '../components/Button'
import { FiEdit2, FiTrash2 } from 'react-icons/fi'

const columns = [
  { key: 'name',   label: 'Name',   sortable: true },
  { key: 'email',  label: 'Email'                  },
  { key: 'status', label: 'Status',
    render: row => <Badge variant={row.status === 'ACTIVE' ? 'success' : 'warning'}>{row.status}</Badge>
  },
]

<Table
  columns={columns}
  data={students}
  loading={loading}
  searchable
  emptyMessage="No students found."
  actions={row => (
    <div className="flex justify-end gap-2">
      <BtnIcon variant="ghost"  size="sm" onClick={() => openEdit(row)}><FiEdit2 size={14}/></BtnIcon>
      <BtnIcon variant="danger" size="sm" onClick={() => handleDelete(row)}><FiTrash2 size={14}/></BtnIcon>
    </div>
  )}
/>`

const codeModal = `import { useState } from 'react'
import { Modal } from '../components/Modal'
import { BtnPrimary, BtnGhost } from '../components/Button'

const [open, setOpen] = useState(false)

<BtnPrimary onClick={() => setOpen(true)}>Open Modal</BtnPrimary>

<Modal
  open={open}
  onClose={() => setOpen(false)}
  title="Add Student"
  description="Fill in the details below."
  size="md"
  footer={
    <>
      <BtnGhost onClick={() => setOpen(false)}>Cancel</BtnGhost>
      <BtnPrimary onClick={handleSave}>Save</BtnPrimary>
    </>
  }
>
  {/* form fields go here */}
</Modal>

// size: "sm" | "md" (default) | "lg"
// Closes on Escape key and backdrop click`

const codeForm = `import { Form, FormGroup, FormActions } from '../components/Form'
import { Input, Dropdown } from '../components/Fields'
import { BtnPrimary, BtnGhost } from '../components/Button'

const [form, setForm] = useState({ firstName: '', lastName: '', email: '', status: '' })
function handleChange(e) { setForm(f => ({ ...f, [e.target.name]: e.target.value })) }

<Form title="Add Student" description="Fill in all fields." onSubmit={handleSubmit}>
  <FormGroup cols={2}>
    <Input label="First Name" name="firstName" value={form.firstName} onChange={handleChange}/>
    <Input label="Last Name"  name="lastName"  value={form.lastName}  onChange={handleChange}/>
  </FormGroup>
  <Input label="Email" name="email" type="email" value={form.email} onChange={handleChange} fullWidth/>
  <Dropdown label="Status" name="status" value={form.status} onChange={handleChange}
    options={[{ value: 'ACTIVE', label: 'Active' }, { value: 'SUSPENDED', label: 'Suspended' }]}/>
  <FormActions>
    <BtnGhost type="button">Cancel</BtnGhost>
    <BtnPrimary type="submit">Save</BtnPrimary>
  </FormActions>
</Form>

// FormGroup cols: 1 | 2 | 3`

const codeApi = `// api/axios.js
import axios from 'axios'
const api = axios.create({ baseURL: 'http://localhost:8080/api' })
export default api

// api/studentApi.js
import api from './axios'
export const getStudents   = ()         => api.get('/students')
export const getStudent    = (id)       => api.get(\`/students/\${id}\`)
export const createStudent = (data)     => api.post('/students', data)
export const updateStudent = (id, data) => api.put(\`/students/\${id}\`, data)
export const deleteStudent = (id)       => api.delete(\`/students/\${id}\`)

// In your page component:
const [students, setStudents] = useState([])
const [loading,  setLoading]  = useState(true)

function fetch() {
  setLoading(true)
  getStudents()
    .then(res => setStudents(res.data))
    .catch(err => console.error(err))
    .finally(() => setLoading(false))
}
useEffect(() => { fetch() }, [])

// Create
createStudent(form).then(() => { setOpen(false); fetch() })

// Update
updateStudent(editTarget.id, form).then(() => { setOpen(false); fetch() })

// Delete
deleteStudent(row.id).then(() => fetch())

// Fetch multiple at once
Promise.all([getStudents(), getCourses()])
  .then(([s, c]) => { setStudents(s.data); setCourses(c.data) })
  .finally(() => setLoading(false))`

// ── Demo data ──────────────────────────────────────────────────────
const demoRows = [
  { id: 1, name: 'Jean Mutabazi',  email: 'jean@school.rw',  status: 'ACTIVE'    },
  { id: 2, name: 'Amina Uwase',    email: 'amina@school.rw', status: 'SUSPENDED' },
  { id: 3, name: 'Eric Habimana',  email: 'eric@school.rw',  status: 'ACTIVE'    },
]
const demoColumns = [
  { key: 'name',   label: 'Name',   sortable: true },
  { key: 'email',  label: 'Email'                  },
  { key: 'status', label: 'Status',
    render: row => <Badge variant={row.status === 'ACTIVE' ? 'success' : 'warning'} dot>{row.status}</Badge>
  },
]

export default function RefPage() {
  const [modalOpen, setModalOpen] = useState(false)
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', status: '' })
  function handleChange(e) { setForm(f => ({ ...f, [e.target.name]: e.target.value })) }

  const courseOptions = [
    { value: 'ACTIVE',    label: 'Active'    },
    { value: 'SUSPENDED', label: 'Suspended' },
  ]

  return (
    <div className="flex gap-6">
      {/* Sticky sidebar */}
      <aside className="hidden lg:block w-40 shrink-0 sticky top-6 self-start">
        <div className="bg-white border border-[#e4e4e7] rounded-xl p-3">
          <p className="text-xs font-bold uppercase tracking-wider text-[#444] px-2 mb-2">Jump to</p>
          {sections.map(s => (
            <a key={s.id} href={`#${s.id}`}
              className="block px-2 py-1.5 text-xs text-[#444] rounded-lg hover:bg-[#fff0f0] hover:text-[#8B0000]">
              {s.label}
            </a>
          ))}
        </div>
      </aside>

      {/* Sections */}
      <div className="flex-1 flex flex-col gap-5 min-w-0">
        <div>
          <h1 className="text-xl font-bold text-[#000]">Component Reference</h1>
          <p className="text-sm text-[#444] mt-0.5">Live previews + copyable code for every component.</p>
        </div>

        <Section id="buttons" title="Buttons" description="All button variants. Use BtnIcon for icon-only square buttons."
          preview={
            <div className="flex flex-wrap gap-3">
              <BtnPrimary>Save</BtnPrimary>
              <BtnSecondary>Secondary</BtnSecondary>
              <BtnOutline>Cancel</BtnOutline>
              <BtnGhost>Later</BtnGhost>
              <BtnDanger>Delete</BtnDanger>
              <BtnSuccess>Approve</BtnSuccess>
              <BtnPrimary loading>Saving...</BtnPrimary>
              <BtnIcon variant="ghost"><FiSearch size={14}/></BtnIcon>
              <BtnIcon variant="outline"><FiEdit2 size={14}/></BtnIcon>
              <BtnIcon variant="danger"><FiTrash2 size={14}/></BtnIcon>
            </div>
          }
          code={codeButtons}
        />

        <Section id="fields" title="Fields" description="Input and Dropdown. Pass state='error' or state='success' for validation styles."
          preview={
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input label="Email" name="email" type="email" placeholder="jean@school.rw" leftIcon={<FiMail size={14}/>}/>
              <Input label="Search" placeholder="Search..." leftIcon={<FiSearch size={14}/>}/>
              <Input label="Error state" state="error" helperText="This field is required."/>
              <Input label="Success state" state="success" helperText="Looks good!"/>
              <Dropdown label="Status" options={courseOptions}/>
              <Dropdown label="Status error" state="error" helperText="Required." options={courseOptions}/>
            </div>
          }
          code={codeFields}
        />

        <Section id="badge" title="Badge" description="Inline status labels. Add dot prop for a colored dot."
          preview={
            <div className="flex flex-wrap gap-3">
              <Badge variant="success" dot>Active</Badge>
              <Badge variant="warning" dot>Suspended</Badge>
              <Badge variant="danger"  dot>Expelled</Badge>
              <Badge variant="info"    dot>Pending</Badge>
              <Badge variant="primary" dot>Graduated</Badge>
              <Badge variant="neutral">Unknown</Badge>
            </div>
          }
          code={codeBadge}
        />

        <Section id="alert" title="Alert" description="Feedback banners. Add dismissible for a close button."
          preview={
            <div className="flex flex-col gap-3">
              <Alert variant="success" title="Saved">Student saved successfully.</Alert>
              <Alert variant="danger"  title="Error" dismissible>Something went wrong.</Alert>
              <Alert variant="warning" title="Warning">Check your inputs.</Alert>
              <Alert variant="info"    title="Note">Remember to refresh the table.</Alert>
            </div>
          }
          code={codeAlert}
        />

        <Section id="card" title="Cards" description="PlainCard, HeaderCard with actions, and StatCard for dashboards."
          preview={
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <PlainCard><p className="text-sm text-[#444]">Plain card — just a white box with border.</p></PlainCard>
              <HeaderCard title="Students" subtitle="All enrolled" hoverable
                actions={<Badge variant="success">Live</Badge>}>
                <p className="text-sm text-[#444]">Header card with actions slot.</p>
              </HeaderCard>
              <StatCard label="Total Students" value="1,284" icon={<FiPlus size={18}/>} trend={{ value: '+8%', up: true }}/>
            </div>
          }
          code={codeCard}
        />

        <Section id="table" title="Table" description="Searchable, sortable table with actions column and loading skeleton."
          preview={
            <Table
              columns={demoColumns}
              data={demoRows}
              searchable
              actions={row => (
                <div className="flex justify-end gap-2">
                  <BtnIcon variant="ghost"  size="sm"><FiEdit2 size={14}/></BtnIcon>
                  <BtnIcon variant="danger" size="sm"><FiTrash2 size={14}/></BtnIcon>
                </div>
              )}
            />
          }
          code={codeTable}
        />

        <Section id="modal" title="Modal" description="Dialog overlay. Closes on Escape and backdrop click."
          preview={
            <div>
              <BtnPrimary onClick={() => setModalOpen(true)}><FiPlus size={14}/> Open Modal</BtnPrimary>
              <Modal open={modalOpen} onClose={() => setModalOpen(false)}
                title="Add Student" description="Fill in the details below."
                footer={
                  <>
                    <BtnGhost onClick={() => setModalOpen(false)}>Cancel</BtnGhost>
                    <BtnPrimary onClick={() => setModalOpen(false)}>Save</BtnPrimary>
                  </>
                }
              >
                <p className="text-sm text-[#444]">Your form fields go here inside the modal body.</p>
              </Modal>
            </div>
          }
          code={codeModal}
        />

        <Section id="form" title="Form" description="Form card with FormGroup grid layout and FormActions button row."
          preview={
            <Form title="Add Student" description="Fill in all fields." onSubmit={e => e.preventDefault()}>
              <FormGroup cols={2}>
                <Input label="First Name" name="firstName" value={form.firstName} onChange={handleChange} placeholder="Jean"/>
                <Input label="Last Name"  name="lastName"  value={form.lastName}  onChange={handleChange} placeholder="Mutabazi"/>
              </FormGroup>
              <Input label="Email" name="email" type="email" value={form.email} onChange={handleChange} placeholder="jean@school.rw" fullWidth/>
              <Dropdown label="Status" name="status" value={form.status} onChange={handleChange} options={courseOptions}/>
              <FormActions>
                <BtnGhost type="button">Cancel</BtnGhost>
                <BtnPrimary type="submit">Save</BtnPrimary>
              </FormActions>
            </Form>
          }
          code={codeForm}
        />

        <Section id="api" title="API Calls" description="Axios setup and the full CRUD pattern used in every page."
          preview={
            <div className="flex flex-col gap-2">
              <p className="text-xs text-[#444]">See the code block below — copy the pattern and change the endpoint name.</p>
              <div className="flex flex-wrap gap-2">
                {['GET all','GET by id','POST','PUT','DELETE','Promise.all'].map(m => (
                  <Badge key={m} variant="neutral">{m}</Badge>
                ))}
              </div>
            </div>
          }
          code={codeApi}
        />
      </div>
    </div>
  )
}
