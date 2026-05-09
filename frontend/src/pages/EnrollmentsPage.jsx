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
import { FiPlus, FiTrash2, FiStar, FiXCircle } from 'react-icons/fi'
import { getAllEnrollments, enrollStudent, gradeEnrollment, dropEnrollment, deleteEnrollment } from '../api/enrollmentApi'
import { getAllStudents } from '../api/studentApi'
import { getAllCourses } from '../api/courseApi'

const statusVariant = { ENROLLED: 'info', PASSED: 'success', FAILED: 'danger', DROPPED: 'neutral' }

const columns = [
  {
    key: 'student', label: 'Student', sortable: true,
    render: (row) => row.student ? `${row.student.firstName} ${row.student.lastName}` : '—',
  },
  { key: 'course',     label: 'Course',      render: (row) => row.course?.title ?? '—' },
  { key: 'enrolledAt', label: 'Enrolled At',  sortable: true },
  {
    key: 'grade', label: 'Grade',
    render: (row) => row.grade != null
      ? <Badge variant={row.grade >= 50 ? 'success' : 'danger'}>{row.grade}%</Badge>
      : <span className="text-[var(--text-muted)]">—</span>,
  },
  {
    key: 'status', label: 'Status', sortable: true,
    render: (row) => <Badge variant={statusVariant[row.status]} dot>{row.status}</Badge>,
  },
]

export default function EnrollmentsPage() {
  const [enrollments, setEnrollments] = useState([])
  const [students,    setStudents]    = useState([])
  const [courses,     setCourses]     = useState([])
  const [loading,     setLoading]     = useState(true)
  const [error,       setError]       = useState(null)
  const [success,     setSuccess]     = useState(null)

  // enroll modal
  const [enrollOpen, setEnrollOpen] = useState(false)
  const [enrollForm, setEnrollForm] = useState({ studentId: '', courseId: '' })
  const [saving,     setSaving]     = useState(false)

  // grade modal
  const [gradeOpen,   setGradeOpen]   = useState(false)
  const [gradeTarget, setGradeTarget] = useState(null)
  const [gradeValue,  setGradeValue]  = useState('')

  function fetchAll() {
    setLoading(true)
    Promise.all([getAllEnrollments(), getAllStudents(), getAllCourses()])
      .then(([e, s, c]) => { setEnrollments(e.data); setStudents(s.data); setCourses(c.data) })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }

  useEffect(() => { fetchAll() }, [])

  function handleEnroll() {
    setSaving(true)
    enrollStudent(enrollForm.studentId, enrollForm.courseId)
      .then(() => { setSuccess('Student enrolled.'); setEnrollOpen(false); fetchAll() })
      .catch(err => setError(err.message))
      .finally(() => setSaving(false))
  }

  function handleGrade() {
    setSaving(true)
    gradeEnrollment(gradeTarget.id, Number(gradeValue))
      .then(() => { setSuccess('Grade saved.'); setGradeOpen(false); fetchAll() })
      .catch(err => setError(err.message))
      .finally(() => setSaving(false))
  }

  function handleDrop(row) {
    if (!window.confirm('Drop this enrollment?')) return
    dropEnrollment(row.id).then(() => { setSuccess('Enrollment dropped.'); fetchAll() }).catch(err => setError(err.message))
  }

  function handleDelete(row) {
    if (!window.confirm('Delete this enrollment?')) return
    deleteEnrollment(row.id).then(() => { setSuccess('Deleted.'); fetchAll() }).catch(err => setError(err.message))
  }

  const studentOptions = students.map(s => ({ value: s.id, label: `${s.firstName} ${s.lastName}` }))
  const courseOptions  = courses.map(c => ({ value: c.id, label: c.title }))

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Enrollments"
        subtitle="Manage student course enrollments."
        breadcrumbs={[{ label: 'Dashboard', href: '/dashboard' }, { label: 'Enrollments' }]}
        actions={<Button onClick={() => { setEnrollForm({ studentId: '', courseId: '' }); setEnrollOpen(true) }}><FiPlus /> Enroll Student</Button>}
      />
      {error   && <Alert variant="danger"  dismissible title="Error">{error}</Alert>}
      {success && <Alert variant="success" dismissible>{success}</Alert>}

      <Table columns={columns} data={enrollments} loading={loading} searchable emptyMessage="No enrollments found."
        actions={(row) => (
          <div className="flex justify-end gap-2">
            {row.status === 'ENROLLED' && (
              <>
                <Button size="sm" variant="outline" onClick={() => { setGradeTarget(row); setGradeValue(''); setGradeOpen(true) }}>
                  <FiStar size={13} /> Grade
                </Button>
                <Button size="sm" variant="ghost" onClick={() => handleDrop(row)}>
                  <FiXCircle size={13} /> Drop
                </Button>
              </>
            )}
            <Button iconOnly variant="ghost" size="sm" onClick={() => handleDelete(row)}><FiTrash2 /></Button>
          </div>
        )}
      />

      {/* Enroll Modal */}
      <Modal open={enrollOpen} onClose={() => setEnrollOpen(false)} title="Enroll a Student"
        footer={<><Button variant="ghost" onClick={() => setEnrollOpen(false)}>Cancel</Button><Button loading={saving} onClick={handleEnroll}>Enroll</Button></>}
      >
        <Form onSubmit={e => { e.preventDefault(); handleEnroll() }}>
          <FormGroup cols={1}>
            <Dropdown label="Student" options={studentOptions} value={enrollForm.studentId}
              onChange={e => setEnrollForm(f => ({ ...f, studentId: e.target.value }))} />
            <Dropdown label="Course"  options={courseOptions}  value={enrollForm.courseId}
              onChange={e => setEnrollForm(f => ({ ...f, courseId: e.target.value }))} />
          </FormGroup>
        </Form>
      </Modal>

      {/* Grade Modal */}
      <Modal open={gradeOpen} onClose={() => setGradeOpen(false)} title="Assign Grade"
        footer={<><Button variant="ghost" onClick={() => setGradeOpen(false)}>Cancel</Button><Button loading={saving} onClick={handleGrade}>Save Grade</Button></>}
      >
        <Input label="Grade (0–100)" type="number" value={gradeValue} onChange={e => setGradeValue(e.target.value)} placeholder="e.g. 85" fullWidth />
      </Modal>
    </div>
  )
}
