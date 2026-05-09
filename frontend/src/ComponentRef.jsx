import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button, { BtnPrimary, BtnSecondary, BtnOutline, BtnGhost, BtnDanger, BtnSuccess, BtnIcon } from './components/ui/Button'
import Input, { InputDefault, InputError, InputSuccess } from './components/ui/Input'
import Dropdown, { DropdownDefault, DropdownError, DropdownSuccess } from './components/ui/Dropdown'
import { Form, FormGroup, FormActions } from './components/ui/Form'
import {
  StatCard, PlainCard, HeaderCard, FooterCard, FullCard, ImageCard,
} from './components/ui/Card'
import { PageContainer, Grid, Divider } from './components/ui/Container'
import Table, { SimpleTable, FullTable } from './components/ui/Table'
import Badge, { BadgePrimary, BadgeSuccess, BadgeWarning, BadgeDanger, BadgeInfo, BadgeNeutral } from './components/ui/Badge'
import Modal from './components/ui/Modal'
import Alert, { AlertInfo, AlertSuccess, AlertWarning, AlertDanger } from './components/ui/Alert'
import { Avatar, AvatarGroup } from './components/ui/Avatar'
import {
  FiSearch, FiMail, FiEye, FiUser, FiPlus, FiTrash2, FiEdit2,
  FiUsers, FiBook, FiAward, FiTrendingUp, FiLayout, FiMenu, FiGithub,
} from 'react-icons/fi'
import './index.css'

// ── static sample data ─────────────────────────────────────────
const courseOptions = [
  { value: 'cs101',   label: 'CS101 — Intro to Programming' },
  { value: 'math201', label: 'MATH201 — Calculus' },
  { value: 'eng101',  label: 'ENG101 — English Composition' },
]
const statusOptions = [
  { value: 'ACTIVE',    label: 'Active'    },
  { value: 'SUSPENDED', label: 'Suspended' },
  { value: 'GRADUATED', label: 'Graduated' },
]
const students = [
  { id: 1, name: 'Jean Mutabazi',      email: 'jean@school.rw',    course: 'CS101',   status: 'ACTIVE',    grade: 87 },
  { id: 2, name: 'Amina Uwase',        email: 'amina@school.rw',   course: 'MATH201', status: 'ACTIVE',    grade: 72 },
  { id: 3, name: 'Eric Habimana',      email: 'eric@school.rw',    course: 'ENG101',  status: 'SUSPENDED', grade: null },
  { id: 4, name: 'Grace Ingabire',     email: 'grace@school.rw',   course: 'CS101',   status: 'GRADUATED', grade: 94 },
  { id: 5, name: 'Patrick Nkurunziza', email: 'patrick@school.rw', course: 'MATH201', status: 'ACTIVE',    grade: 61 },
]
const statusVariant = { ACTIVE: 'success', SUSPENDED: 'warning', GRADUATED: 'primary' }

const tableColumns = [
  {
    key: 'name', label: 'Student', sortable: true,
    render: (row) => (
      <div className="flex items-center gap-3">
        <Avatar name={row.name} size="sm" />
        <div>
          <p className="font-medium text-[var(--text-heading)]">{row.name}</p>
          <p className="text-xs text-[var(--text-muted)]">{row.email}</p>
        </div>
      </div>
    ),
  },
  { key: 'course', label: 'Course', sortable: true },
  {
    key: 'status', label: 'Status', sortable: true,
    render: (row) => <Badge variant={statusVariant[row.status]} dot>{row.status}</Badge>,
  },
  {
    key: 'grade', label: 'Grade', sortable: true,
    render: (row) => row.grade != null
      ? <Badge variant={row.grade >= 80 ? 'success' : row.grade >= 50 ? 'info' : 'danger'}>{row.grade}%</Badge>
      : <span className="text-[var(--text-muted)]">—</span>,
  },
  { key: 'email', label: 'Email', hidden: true },
]

// ── section label ──────────────────────────────────────────────
function Label({ id, title, hint }) {
  return (
    <div id={id} className="flex flex-col gap-0.5 pb-3 border-b border-[var(--border)] scroll-mt-8">
      <h2 className="text-base font-bold text-[var(--text-heading)]">{title}</h2>
      {hint && <p className="text-xs text-[var(--text-muted)] font-mono bg-[var(--bg-muted)] px-2 py-1 rounded w-fit">{hint}</p>}
    </div>
  )
}

// ── sticky sidebar nav ─────────────────────────────────────────
const sections = [
  { id: 'stat-cards',  label: 'Stat Cards'  },
  { id: 'cards',       label: 'Cards'       },
  { id: 'badges',      label: 'Badges'      },
  { id: 'alerts',      label: 'Alerts'      },
  { id: 'avatars',     label: 'Avatars'     },
  { id: 'table',       label: 'Table'       },
  { id: 'buttons',     label: 'Buttons'     },
  { id: 'inputs',      label: 'Inputs'      },
  { id: 'dropdowns',   label: 'Dropdowns'   },
  { id: 'form',        label: 'Form'        },
  { id: 'modal',       label: 'Modal'       },
  { id: 'layouts',     label: 'Layouts'     },
]

export default function ComponentRef() {
  const navigate = useNavigate()
  const [form, setForm]           = useState({ firstName: '', lastName: '', email: '', course: '', status: '' })
  const [loading, setLoading]     = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)
  const [tableLoading, setTableLoading] = useState(false)

  function handleChange(e) { setForm(f => ({ ...f, [e.target.name]: e.target.value })) }
  function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => { setLoading(false); setSubmitted(true) }, 1500)
  }

  return (
    <div className="min-h-screen bg-[var(--bg-subtle)]">

      {/* ── Top bar ─────────────────────────────────────────────── */}
      <header className="sticky top-0 z-30 bg-[var(--surface)] border-b border-[var(--border)] shadow-[var(--shadow-sm)]">
        <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-[var(--radius)] bg-[var(--accent)] flex items-center justify-center">
              <FiAward size={14} className="text-white" />
            </div>
            <span className="font-bold text-[var(--text-heading)] text-sm">SchoolMS</span>
            <span className="text-[var(--border)]">|</span>
            <span className="text-sm text-[var(--text-muted)]">Component Reference</span>
          </div>
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 text-sm text-[var(--text-muted)] hover:text-[var(--text-heading)] transition-colors"
          >
            <FiGithub size={16} /> GitHub
          </a>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 flex gap-8 py-8">

        {/* ── Sticky sidebar ──────────────────────────────────────── */}
        <aside className="hidden lg:flex flex-col gap-1 w-44 shrink-0 sticky top-20 self-start">
          <p className="text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-2">Components</p>
          {sections.map(s => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="text-sm text-[var(--text)] hover:text-[var(--accent)] hover:bg-[var(--accent-light)] px-2 py-1.5 rounded-[var(--radius-sm)] transition-colors"
            >
              {s.label}
            </a>
          ))}
        </aside>

        {/* ── Main content ────────────────────────────────────────── */}
        <main className="flex-1 flex flex-col gap-14 min-w-0">

          {/* STAT CARDS */}
          <section className="flex flex-col gap-4">
            <Label
              id="stat-cards"
              title="Stat Cards"
              hint="<StatCard label='' value='' icon={<FiUsers/>} trend={{value:'+8%', up:true}} />"
            />
            <Grid cols={4}>
              <StatCard label="Total Students" value="1,284" icon={<FiUsers />}      trend={{ value: '+8%',  up: true  }} />
              <StatCard label="Active Courses" value="42"    icon={<FiBook />}       trend={{ value: '+3%',  up: true  }} />
              <StatCard label="Graduated"      value="318"   icon={<FiAward />}      trend={{ value: '+12%', up: true  }} />
              <StatCard label="Pass Rate"      value="91%"   icon={<FiTrendingUp />} trend={{ value: '-2%',  up: false }} />
            </Grid>
          </section>

          <Divider />

          {/* CARDS */}
          <section className="flex flex-col gap-4">
            <Label
              id="cards"
              title="Cards — 5 Types"
              hint="PlainCard | HeaderCard | FooterCard | FullCard | ImageCard"
            />
            <Grid cols={3}>
              <PlainCard>
                <p className="text-xs font-mono text-[var(--accent)] font-semibold mb-2">Type 1 — Plain</p>
                <p className="text-sm text-[var(--text-muted)]">No header, no footer. Just content.</p>
              </PlainCard>

              <HeaderCard
                title="Type 2 — Header Only"
                subtitle="No footer."
                actions={<Badge variant="success" dot>Active</Badge>}
                hoverable
              >
                <p className="text-sm text-[var(--text-muted)]">Good for detail views and settings panels.</p>
              </HeaderCard>

              <FooterCard
                footer={
                  <div className="flex justify-end gap-2">
                    <Button variant="ghost" size="sm">Cancel</Button>
                    <Button size="sm">Confirm</Button>
                  </div>
                }
              >
                <p className="text-xs font-mono text-[var(--accent)] font-semibold mb-2">Type 3 — Footer Only</p>
                <p className="text-sm text-[var(--text-muted)]">No header, has a footer action bar.</p>
              </FooterCard>

              <FullCard
                title="Type 4 — Full Card"
                subtitle="Header + body + footer."
                actions={
                  <div className="flex gap-1">
                    <Button iconOnly variant="ghost" size="sm"><FiEdit2 /></Button>
                    <Button iconOnly variant="ghost" size="sm"><FiTrash2 /></Button>
                  </div>
                }
                footer={
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[var(--text-muted)]">Last updated: today</span>
                    <Button variant="outline" size="sm">View</Button>
                  </div>
                }
              >
                <p className="text-sm text-[var(--text-muted)]">Complete card with all three zones.</p>
              </FullCard>

              <ImageCard
                src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=400&h=160&fit=crop"
                title="Type 5 — Image Card"
                subtitle="CS101 — Intro to Programming"
                hoverable
                footer={
                  <div className="flex items-center justify-between">
                    <Badge variant="success" dot>Active</Badge>
                    <Button size="sm">Enroll</Button>
                  </div>
                }
              >
                <p className="text-sm text-[var(--text-muted)]">Top image with body and footer.</p>
              </ImageCard>

              <ImageCard
                title="Type 5 — No Image"
                subtitle="Gradient banner fallback"
                hoverable
                footer={<div className="flex justify-end"><Button variant="outline" size="sm">View</Button></div>}
              >
                <p className="text-sm text-[var(--text-muted)]">No src — shows gradient with first letter.</p>
              </ImageCard>
            </Grid>
          </section>

          <Divider />

          {/* BADGES */}
          <section className="flex flex-col gap-4">
            <Label id="badges" title="Badges" hint="<Badge variant='success' size='md' dot>Active</Badge>" />
            <div className="flex flex-wrap gap-3">
              <Badge variant="primary">Primary</Badge>
              <Badge variant="success">Success</Badge>
              <Badge variant="warning">Warning</Badge>
              <Badge variant="danger">Danger</Badge>
              <Badge variant="info">Info</Badge>
              <Badge variant="neutral">Neutral</Badge>
            </div>
            <div className="flex flex-wrap gap-3">
              <Badge variant="success" dot>Active</Badge>
              <Badge variant="warning" dot>Suspended</Badge>
              <Badge variant="primary" dot>Graduated</Badge>
              <Badge variant="danger"  dot>Failed</Badge>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Badge variant="success" size="sm">Small</Badge>
              <Badge variant="success" size="md">Medium</Badge>
              <Badge variant="success" size="lg">Large</Badge>
            </div>
          </section>

          <Divider />

          {/* ALERTS */}
          <section className="flex flex-col gap-4">
            <Label id="alerts" title="Alerts" hint="<Alert variant='success' title='Done' dismissible>Message.</Alert>" />
            <Alert variant="info"    title="Info">New semester registration opens on Monday.</Alert>
            <Alert variant="success" title="Success">Student enrolled successfully.</Alert>
            <Alert variant="warning" title="Warning" dismissible>This student has 2 missing assignments.</Alert>
            <Alert variant="danger"  title="Error"   dismissible>Failed to save. Please try again.</Alert>
          </section>

          <Divider />

          {/* AVATARS */}
          <section className="flex flex-col gap-4">
            <Label
              id="avatars"
              title="Avatars"
              hint="<Avatar name='Jean Mutabazi' size='md' />   <AvatarGroup names={[...]} max={4} />"
            />
            <div className="flex flex-wrap items-end gap-8">
              <div className="flex items-end gap-3">
                <Avatar name="Jean Mutabazi"  size="sm" />
                <Avatar name="Amina Uwase"    size="md" />
                <Avatar name="Eric Habimana"  size="lg" />
                <Avatar name="Grace Ingabire" size="xl" />
              </div>
              <div className="flex flex-col gap-1">
                <p className="text-xs text-[var(--text-muted)]">AvatarGroup — max=4, +1 overflow</p>
                <AvatarGroup
                  names={['Jean Mutabazi','Amina Uwase','Eric Habimana','Grace Ingabire','Patrick Nkurunziza']}
                  max={4}
                />
              </div>
            </div>
          </section>

          <Divider />

          {/* TABLE */}
          <section className="flex flex-col gap-4">
            <Label
              id="table"
              title="Table — sortable · searchable · column toggle"
              hint="<Table columns={columns} data={data} searchable actions={(row) => <Button>...</Button>} />"
            />
            <div className="flex justify-end gap-2">
              <Button
                variant="outline" size="sm"
                onClick={() => { setTableLoading(true); setTimeout(() => setTableLoading(false), 1500) }}
              >
                Simulate Loading
              </Button>
              <Button size="sm" onClick={() => setModalOpen(true)}>
                <FiPlus /> Add Student
              </Button>
            </div>
            <Table
              columns={tableColumns}
              data={students}
              loading={tableLoading}
              searchable
              emptyMessage="No students found."
              actions={(row) => (
                <div className="flex items-center justify-end gap-2">
                  <Button iconOnly variant="ghost" size="sm"><FiEdit2 /></Button>
                  <Button iconOnly variant="ghost" size="sm"><FiTrash2 /></Button>
                </div>
              )}
            />
          </section>

          <Divider />

          {/* BUTTONS */}
          <section className="flex flex-col gap-4">
            <Label
              id="buttons"
              title="Buttons"
              hint="<Button variant='primary' size='md' loading={false} disabled={false} iconOnly fullWidth>"
            />
            <div className="flex flex-wrap gap-3">
              <Button variant="primary">Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="danger">Danger</Button>
              <Button variant="success">Success</Button>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Button size="sm">Small</Button>
              <Button size="md">Medium</Button>
              <Button size="lg">Large</Button>
              <Button loading>Saving...</Button>
              <Button disabled>Disabled</Button>
              <Button><FiPlus /> With Icon</Button>
              <Button iconOnly variant="outline"><FiSearch /></Button>
              <Button iconOnly variant="ghost"><FiUser /></Button>
            </div>
            <Button fullWidth>Full Width Button</Button>
          </section>

          <Divider />

          {/* INPUTS */}
          <section className="flex flex-col gap-4">
            <Label
              id="inputs"
              title="Inputs"
              hint="<Input label='' state='error' helperText='' leftIcon={} rightIcon={} disabled />"
            />
            <Grid cols={2}>
              <Input label="Default"       placeholder="Enter value..." />
              <Input label="With Helper"   placeholder="Enter email..."  helperText="We'll never share your email." />
              <Input label="Error State"   placeholder="Enter value..."  state="error"   helperText="This field is required." />
              <Input label="Success State" placeholder="Enter value..."  state="success" helperText="Looks good!" />
              <Input label="Left Icon"     placeholder="Search..."       leftIcon={<FiSearch size={15} />} />
              <Input label="Right Icon"    placeholder="Password..."     rightIcon={<FiEye size={15} />} type="password" />
              <Input label="Disabled"      placeholder="Cannot edit"     disabled />
            </Grid>
          </section>

          <Divider />

          {/* DROPDOWNS */}
          <section className="flex flex-col gap-4">
            <Label
              id="dropdowns"
              title="Dropdowns"
              hint="<Dropdown label='' options={[{value:'', label:''}]} state='' helperText='' />"
            />
            <Grid cols={2}>
              <Dropdown label="Select Course"  options={courseOptions} helperText="Choose a course." />
              <Dropdown label="Student Status" options={statusOptions} state="error"   helperText="Status is required." />
              <Dropdown label="Small"          options={statusOptions} size="sm" />
              <Dropdown label="Success State"  options={courseOptions} state="success" helperText="Course selected!" />
            </Grid>
          </section>

          <Divider />

          {/* FORM */}
          <section className="flex flex-col gap-4">
            <Label
              id="form"
              title="Form"
              hint="<Form title='' onSubmit={fn}> <FormGroup cols={2}> ... </FormGroup> <FormActions> ... </FormActions> </Form>"
            />
            <Form
              title="Enroll a Student"
              description="Fill in the details below to enroll a new student into a course."
              onSubmit={handleSubmit}
            >
              <FormGroup cols={2}>
                <Input label="First Name" name="firstName" placeholder="e.g. Jean"     value={form.firstName} onChange={handleChange} leftIcon={<FiUser size={15} />} />
                <Input label="Last Name"  name="lastName"  placeholder="e.g. Mutabazi" value={form.lastName}  onChange={handleChange} />
              </FormGroup>
              <Input label="Email Address" name="email" type="email" placeholder="student@school.rw" value={form.email} onChange={handleChange} leftIcon={<FiMail size={15} />} fullWidth />
              <FormGroup cols={2}>
                <Dropdown label="Course" name="course" options={courseOptions} value={form.course} onChange={handleChange} />
                <Dropdown label="Status" name="status" options={statusOptions} value={form.status} onChange={handleChange} />
              </FormGroup>
              {submitted && <Alert variant="success">Student enrolled successfully!</Alert>}
              <FormActions>
                <Button variant="ghost" type="button" onClick={() => { setForm({ firstName:'',lastName:'',email:'',course:'',status:'' }); setSubmitted(false) }}>
                  Reset
                </Button>
                <Button type="submit" loading={loading}>Enroll Student</Button>
              </FormActions>
            </Form>
          </section>

          <Divider />

          {/* MODAL */}
          <section className="flex flex-col gap-4">
            <Label
              id="modal"
              title="Modal"
              hint="<Modal open={open} onClose={fn} title='' size='md' footer={...}> content </Modal>"
            />
            <div>
              <Button onClick={() => setModalOpen(true)}>Open Modal</Button>
            </div>
          </section>

          <Divider />

          {/* ── LAYOUT PICKER ──────────────────────────────────────── */}
          <section id="layouts" className="flex flex-col gap-6 scroll-mt-8">
            <div className="flex flex-col gap-0.5 pb-3 border-b border-[var(--border)]">
              <h2 className="text-base font-bold text-[var(--text-heading)]">Layouts</h2>
              <p className="text-xs text-[var(--text-muted)]">Two layout options — click to open in a new page with real backend data.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

              {/* Dashboard Layout */}
              <button
                onClick={() => navigate('/dashboard')}
                className="group flex flex-col gap-4 bg-[var(--surface)] border-2 border-[var(--border)] hover:border-[var(--accent)] rounded-[var(--radius-lg)] p-6 cursor-pointer transition-all duration-200 hover:shadow-[var(--shadow-md)] text-left"
              >
                {/* Preview */}
                <div className="w-full h-36 rounded-[var(--radius)] bg-[var(--bg-muted)] overflow-hidden flex border border-[var(--border)]">
                  <div className="w-12 bg-[var(--accent)] flex flex-col gap-1.5 p-2 pt-3">
                    <div className="w-5 h-5 bg-white/30 rounded mx-auto mb-1" />
                    {[1,2,3,4,5].map(i => <div key={i} className="h-1.5 bg-white/30 rounded-full" />)}
                  </div>
                  <div className="flex-1 flex flex-col">
                    <div className="h-6 bg-[var(--surface)] border-b border-[var(--border)] flex items-center px-2 gap-1">
                      <div className="w-12 h-2 bg-[var(--border)] rounded-full" />
                    </div>
                    <div className="flex-1 p-2 flex flex-col gap-2">
                      <div className="grid grid-cols-3 gap-1">
                        {[1,2,3].map(i => <div key={i} className="h-6 bg-[var(--accent-light)] rounded" />)}
                      </div>
                      <div className="h-16 bg-[var(--border)] rounded" />
                    </div>
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-2 font-semibold text-[var(--text-heading)] group-hover:text-[var(--accent)] transition-colors mb-1">
                    <FiLayout size={16} /> Dashboard Layout
                  </div>
                  <p className="text-xs text-[var(--text-muted)]">Collapsible sidebar + topbar. Full CRUD on all entities with real backend data.</p>
                </div>
              </button>

              {/* Header Layout */}
              <button
                onClick={() => navigate('/home')}
                className="group flex flex-col gap-4 bg-[var(--surface)] border-2 border-[var(--border)] hover:border-[var(--accent)] rounded-[var(--radius-lg)] p-6 cursor-pointer transition-all duration-200 hover:shadow-[var(--shadow-md)] text-left"
              >
                {/* Preview */}
                <div className="w-full h-36 rounded-[var(--radius)] bg-[var(--bg-muted)] overflow-hidden flex flex-col border border-[var(--border)]">
                  <div className="h-7 bg-[var(--accent)] flex items-center px-3 gap-2">
                    <div className="w-10 h-2.5 bg-white/60 rounded-full" />
                    <div className="flex gap-1.5 ml-2">
                      {[1,2,3,4].map(i => <div key={i} className="w-6 h-1.5 bg-white/40 rounded-full" />)}
                    </div>
                  </div>
                  <div className="flex-1 p-2 flex flex-col gap-2">
                    <div className="h-10 bg-[var(--accent-light)] rounded flex items-center justify-center">
                      <div className="w-24 h-2 bg-[var(--accent)]/30 rounded-full" />
                    </div>
                    <div className="grid grid-cols-3 gap-1">
                      {[1,2,3].map(i => <div key={i} className="h-10 bg-[var(--border)] rounded" />)}
                    </div>
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-2 font-semibold text-[var(--text-heading)] group-hover:text-[var(--accent)] transition-colors mb-1">
                    <FiMenu size={16} /> Header Layout
                  </div>
                  <p className="text-xs text-[var(--text-muted)]">Sticky topbar + footer. Public-facing page showing courses from the backend.</p>
                </div>
              </button>
            </div>
          </section>

          {/* bottom padding */}
          <div className="h-8" />
        </main>
      </div>

      {/* Modal instance */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Add New Student"
        description="Fill in the student details below."
        footer={
          <>
            <Button variant="ghost" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button onClick={() => setModalOpen(false)}>Save Student</Button>
          </>
        }
      >
        <div className="flex flex-col gap-4">
          <FormGroup cols={2}>
            <Input label="First Name" placeholder="e.g. Jean" />
            <Input label="Last Name"  placeholder="e.g. Mutabazi" />
          </FormGroup>
          <Input label="Email" type="email" placeholder="student@school.rw" leftIcon={<FiMail size={15} />} fullWidth />
          <FormGroup cols={2}>
            <Dropdown label="Course" options={courseOptions} />
            <Dropdown label="Status" options={statusOptions} />
          </FormGroup>
        </div>
      </Modal>
    </div>
  )
}
