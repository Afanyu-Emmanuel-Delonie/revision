# SchoolMS — UI Component Library & Full Stack Reference

A full-stack school management system built with **React + Tailwind v4** (frontend) and **Spring Boot + PostgreSQL** (backend).  
This project is a copy-paste reference for exams and projects.

---

## Quick Start

### Backend
```bash
# 1. Create the database
createdb revision_db

# 2. Set credentials if your local Postgres user/password differs
# PowerShell:
#   $env:DB_USERNAME="postgres"
#   $env:DB_PASSWORD="your-password"
# Bash:
#   export DB_USERNAME=postgres
#   export DB_PASSWORD=your-password

# 3. Run — database seeds automatically on first start
cd backend
./mvnw spring-boot:run
```

### Frontend
```bash
cd frontend
npm install
npm run dev
# → http://localhost:5173
```

> The app opens on the **Component Reference** page.  
> Scroll to the bottom to pick a layout and see real backend data.

---

## Project Structure

```
frontend/src/
├── api/                  # All axios API calls
│   ├── axios.js          # Configured instance + interceptors
│   ├── studentApi.js
│   ├── courseApi.js
│   ├── teacherApi.js
│   ├── departmentApi.js
│   ├── enrollmentApi.js
│   └── locationApi.js
├── components/ui/        # All reusable components
│   ├── Button.jsx
│   ├── Input.jsx
│   ├── Dropdown.jsx
│   ├── Form.jsx
│   ├── Card.jsx
│   ├── Table.jsx
│   ├── Badge.jsx
│   ├── Modal.jsx
│   ├── Alert.jsx
│   ├── Avatar.jsx
│   ├── Container.jsx
│   └── PageHeader.jsx
├── layouts/
│   ├── DashboardLayout.jsx   # Sidebar + topbar
│   └── HeaderLayout.jsx      # Topbar only
├── pages/                # One file per route
└── ComponentRef.jsx      # Main reference page (/)
```

---

## Components

### Button

```jsx
import Button from './components/ui/Button'

<Button variant="primary" size="md">Click me</Button>
<Button variant="danger" size="sm" loading>Saving...</Button>
<Button iconOnly variant="outline"><FiSearch /></Button>
<Button fullWidth>Full Width</Button>
```

| Prop | Type | Default | Options |
|------|------|---------|---------|
| `variant` | string | `primary` | `primary` `secondary` `outline` `ghost` `danger` `success` |
| `size` | string | `md` | `sm` `md` `lg` |
| `loading` | bool | `false` | shows spinner, disables button |
| `disabled` | bool | `false` | |
| `iconOnly` | bool | `false` | makes button square |
| `fullWidth` | bool | `false` | |
| `type` | string | `button` | `button` `submit` `reset` |

---

### Input

```jsx
import Input from './components/ui/Input'

<Input label="Email" placeholder="student@school.rw" />
<Input label="Search" leftIcon={<FiSearch size={15} />} />
<Input label="Password" rightIcon={<FiEye />} type="password" />
<Input label="Name" state="error" helperText="Required." />
<Input label="Name" state="success" helperText="Looks good!" />
<Input label="Disabled" disabled />
```

| Prop | Type | Default | Options |
|------|------|---------|---------|
| `label` | string | — | |
| `helperText` | string | — | shown below input |
| `state` | string | `default` | `default` `error` `success` |
| `size` | string | `md` | `sm` `md` `lg` |
| `leftIcon` | node | — | |
| `rightIcon` | node | — | |
| `fullWidth` | bool | `false` | |
| `disabled` | bool | `false` | |
| `...rest` | — | — | all native `<input>` props |

---

### Dropdown

```jsx
import Dropdown from './components/ui/Dropdown'

const options = [
  { value: 'ACTIVE', label: 'Active' },
  { value: 'SUSPENDED', label: 'Suspended' },
]

<Dropdown label="Status" options={options} />
<Dropdown label="Status" options={options} state="error" helperText="Required." />
```

| Prop | Type | Default | Notes |
|------|------|---------|-------|
| `options` | `{value, label}[]` | `[]` | |
| `placeholder` | string | `Select an option` | |
| `state` | string | `default` | `default` `error` `success` |
| `size` | string | `md` | `sm` `md` `lg` |
| `label` | string | — | |
| `helperText` | string | — | |
| `...rest` | — | — | all native `<select>` props |

---

### Form, FormGroup, FormActions

```jsx
import { Form, FormGroup, FormActions } from './components/ui/Form'

<Form title="Enroll Student" description="..." onSubmit={handleSubmit}>
  <FormGroup cols={2}>
    <Input label="First Name" name="firstName" value={form.firstName} onChange={handleChange} />
    <Input label="Last Name"  name="lastName"  value={form.lastName}  onChange={handleChange} />
  </FormGroup>
  <Input label="Email" name="email" fullWidth value={form.email} onChange={handleChange} />
  <FormActions>
    <Button variant="ghost" type="button">Cancel</Button>
    <Button type="submit" loading={saving}>Save</Button>
  </FormActions>
</Form>
```

| Component | Key Props |
|-----------|-----------|
| `Form` | `title` `description` `onSubmit` |
| `FormGroup` | `cols` — `1` `2` `3` (responsive grid) |
| `FormActions` | none — right-aligns children with top border |

---

### Cards — 5 Types

```jsx
import {
  PlainCard, HeaderCard, FooterCard, FullCard, ImageCard
} from './components/ui/Card'

// Type 1 — no header, no footer
<PlainCard>content</PlainCard>

// Type 2 — header only
<HeaderCard title="Title" subtitle="Sub" actions={<Badge>Active</Badge>} hoverable>
  content
</HeaderCard>

// Type 3 — footer only
<FooterCard footer={<Button>Save</Button>}>
  content
</FooterCard>

// Type 4 — header + body + footer
<FullCard
  title="Title"
  subtitle="Sub"
  actions={<Button iconOnly variant="ghost"><FiEdit2 /></Button>}
  footer={<Button variant="outline" size="sm">View</Button>}
>
  content
</FullCard>

// Type 5 — image banner + body + optional footer
<ImageCard
  src="https://..."   // omit for gradient fallback
  title="CS101"
  subtitle="3 credits"
  hoverable
  footer={<Button size="sm">Enroll</Button>}
>
  optional body content
</ImageCard>
```

All card types accept `hoverable` (bool) and `className`.

---

### StatCard

```jsx
import { StatCard } from './components/ui/Card'

<StatCard
  label="Total Students"
  value="1,284"
  icon={<FiUsers />}
  trend={{ value: '+8%', up: true }}
/>
```

---

### Table

```jsx
import Table from './components/ui/Table'

const columns = [
  { key: 'name',   label: 'Name',   sortable: true },
  { key: 'email',  label: 'Email',  hidden: true },   // hidden by default
  {
    key: 'status', label: 'Status', sortable: true,
    render: (row) => <Badge variant="success">{row.status}</Badge>,
  },
]

<Table
  columns={columns}
  data={students}
  loading={loading}
  searchable
  emptyMessage="No students found."
  actions={(row) => (
    <div className="flex gap-2">
      <Button iconOnly variant="ghost" size="sm" onClick={() => openEdit(row)}><FiEdit2 /></Button>
      <Button iconOnly variant="ghost" size="sm" onClick={() => handleDelete(row)}><FiTrash2 /></Button>
    </div>
  )}
/>
```

| Column field | Type | Notes |
|---|---|---|
| `key` | string | matches data field name |
| `label` | string | header text |
| `sortable` | bool | click header to sort |
| `hidden` | bool | hidden by default, user can toggle |
| `render` | `(row) => node` | custom cell renderer |
| `className` | string | extra CSS on th + td |

| Table prop | Type | Notes |
|---|---|---|
| `columns` | array | see above |
| `data` | array | array of objects |
| `loading` | bool | shows skeleton rows |
| `searchable` | bool | shows search bar |
| `emptyMessage` | string | shown when data is empty |
| `actions` | `(row) => node` | right-aligned Actions column |

---

### Badge

```jsx
import Badge from './components/ui/Badge'

<Badge variant="success">Active</Badge>
<Badge variant="warning" dot>Suspended</Badge>
<Badge variant="danger" size="sm">Failed</Badge>
```

| Prop | Options |
|------|---------|
| `variant` | `primary` `success` `warning` `danger` `info` `neutral` |
| `size` | `sm` `md` `lg` |
| `dot` | bool — shows colored dot before text |

---

### Alert

```jsx
import Alert from './components/ui/Alert'

<Alert variant="success" title="Done">Student saved.</Alert>
<Alert variant="danger" title="Error" dismissible>Something went wrong.</Alert>
```

| Prop | Options |
|------|---------|
| `variant` | `info` `success` `warning` `danger` |
| `title` | string — bold heading |
| `dismissible` | bool — shows × button |

---

### Modal

```jsx
import Modal from './components/ui/Modal'

const [open, setOpen] = useState(false)

<Button onClick={() => setOpen(true)}>Open</Button>

<Modal
  open={open}
  onClose={() => setOpen(false)}
  title="Add Student"
  description="Fill in the details."
  size="md"
  footer={
    <>
      <Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
      <Button onClick={handleSave}>Save</Button>
    </>
  }
>
  {/* form content */}
</Modal>
```

| Prop | Options |
|------|---------|
| `open` | bool |
| `onClose` | function — also called on Escape key and backdrop click |
| `size` | `sm` `md` `lg` `xl` |
| `title` | string |
| `description` | string |
| `footer` | node — right-aligned button row |

---

### Avatar & AvatarGroup

```jsx
import { Avatar, AvatarGroup } from './components/ui/Avatar'

<Avatar name="Jean Mutabazi" size="md" />
<Avatar name="Jean Mutabazi" src="/photo.jpg" size="lg" />

<AvatarGroup
  names={['Jean Mutabazi', 'Amina Uwase', 'Eric Habimana', 'Grace Ingabire']}
  max={3}
  size="md"
/>
```

| Prop | Options |
|------|---------|
| `size` | `sm` `md` `lg` `xl` |
| `src` | image URL — falls back to initials if omitted |
| `name` | string — used for initials and deterministic color |

---

### Container Utilities

```jsx
import { PageContainer, Section, SectionHeader, Grid, Divider } from './components/ui/Container'

<PageContainer maxWidth="lg">   {/* sm | md | lg | xl | full */}
  <Section>
    <SectionHeader title="Students" description="All enrolled students." actions={<Button>Add</Button>} />
    <Grid cols={3}>             {/* 1 | 2 | 3 | 4 */}
      ...
    </Grid>
  </Section>
  <Divider />
  <Divider label="OR" />
</PageContainer>
```

---

### PageHeader

```jsx
import PageHeader from './components/ui/PageHeader'

<PageHeader
  title="Students"
  subtitle="Manage all enrolled students."
  breadcrumbs={[
    { label: 'Dashboard', href: '/dashboard' },
    { label: 'Students' },
  ]}
  actions={<Button><FiPlus /> Add Student</Button>}
/>
```

---

## API Usage Pattern

Every page follows this exact pattern:

```jsx
import { useState, useEffect } from 'react'
import { getAllStudents, createStudent, updateStudent, deleteStudent } from '../api/studentApi'

export default function StudentsPage() {
  const [students, setStudents] = useState([])
  const [loading,  setLoading]  = useState(true)
  const [error,    setError]    = useState(null)

  // 1. Fetch on mount
  function fetchStudents() {
    setLoading(true)
    getAllStudents()
      .then(res => setStudents(res.data))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }
  useEffect(() => { fetchStudents() }, [])

  // 2. Create
  function handleCreate(formData) {
    createStudent(formData).then(() => fetchStudents())
  }

  // 3. Update
  function handleUpdate(id, formData) {
    updateStudent(id, formData).then(() => fetchStudents())
  }

  // 4. Delete
  function handleDelete(id) {
    deleteStudent(id).then(() => fetchStudents())
  }
}
```

---

## Layouts

### Dashboard Layout — `/dashboard`
- Collapsible sidebar with nav links
- Topbar with breadcrumb + notifications + user avatar
- `<Outlet />` renders the active page
- Add a page: create `pages/YourPage.jsx` → add route in `App.jsx` → add nav item in `DashboardLayout.jsx`

### Header Layout — `/home`
- Sticky topbar with nav links + login/signup buttons
- `<Outlet />` renders the active page
- Footer with copyright

---

## Backend Endpoints

| Entity | Base URL | Extra endpoints |
|--------|----------|-----------------|
| Students | `/api/students` | `/status/:status` `/location/:id` `/search?lastName=` `/born-after?date=` |
| Courses | `/api/courses` | `/department/:id` `/teacher/:id` `/status/:status` `/credits?min=` `/search?title=` |
| Teachers | `/api/teachers` | `/department/:id` `/status/:status` `/filter?departmentId=&status=` |
| Departments | `/api/departments` | `/code/:code` `/search?name=` |
| Enrollments | `/api/enrollments` | `/student/:id` `/course/:id` `/enroll?studentId=&courseId=` `/:id/grade?value=` `/:id/drop` |
| Locations | `/api/locations` | `/provinces` `/type/:type` `/:id/children` |

---

## Color System

Primary brand color: `#8B0000` (Dark Red)

| Token | Value | Use |
|-------|-------|-----|
| `--accent` | `#8B0000` | buttons, links, active states |
| `--accent-light` | `#fff0f0` | badge backgrounds, hover fills |
| `--bg` | `#ffffff` | page background |
| `--bg-subtle` | `#fafafa` | page wrapper background |
| `--surface` | `#ffffff` | cards, modals, sidebar |
| `--border` | `#e4e4e7` | all borders |
| `--text` | `#71717a` | body text |
| `--text-heading` | `#27272a` | headings, labels |
| `--text-muted` | `#a1a1aa` | placeholders, hints |
| `--success` | `#10b981` | |
| `--warning` | `#f59e0b` | |
| `--danger` | `#ef4444` | |
| `--info` | `#3b82f6` | |
