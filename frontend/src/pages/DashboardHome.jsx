import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { StatCard, HeaderCard } from '../components/ui/Card'
import { Grid } from '../components/ui/Container'
import Table from '../components/ui/Table'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import Alert from '../components/ui/Alert'
import { Avatar } from '../components/ui/Avatar'
import { FiUsers, FiBook, FiAward, FiTrendingUp, FiArrowRight, FiLayers } from 'react-icons/fi'
import { getAllStudents } from '../api/studentApi'
import { getAllCourses } from '../api/courseApi'
import { getAllTeachers } from '../api/teacherApi'
import { getAllDepartments } from '../api/departmentApi'
import { getAllEnrollments } from '../api/enrollmentApi'

const statusVariant = { ACTIVE: 'success', SUSPENDED: 'warning', GRADUATED: 'primary' }
const enrollVariant = { ENROLLED: 'info', PASSED: 'success', FAILED: 'danger', DROPPED: 'neutral' }

const studentCols = [
  {
    key: 'name', label: 'Student',
    render: (row) => (
      <div className="flex items-center gap-3">
        <Avatar name={`${row.firstName} ${row.lastName}`} size="sm" />
        <span className="font-medium text-[var(--text-heading)]">{row.firstName} {row.lastName}</span>
      </div>
    ),
  },
  { key: 'email', label: 'Email' },
  {
    key: 'status', label: 'Status',
    render: (row) => <Badge variant={statusVariant[row.status]} dot>{row.status}</Badge>,
  },
]

const enrollCols = [
  { key: 'student', label: 'Student',  render: (row) => row.student ? `${row.student.firstName} ${row.student.lastName}` : '—' },
  { key: 'course',  label: 'Course',   render: (row) => row.course?.title ?? '—' },
  { key: 'grade',   label: 'Grade',    render: (row) => row.grade != null ? <Badge variant={row.grade >= 50 ? 'success' : 'danger'}>{row.grade}%</Badge> : <span className="text-[var(--text-muted)]">—</span> },
  { key: 'status',  label: 'Status',   render: (row) => <Badge variant={enrollVariant[row.status]} dot>{row.status}</Badge> },
]

export default function DashboardHome() {
  const navigate = useNavigate()
  const [data,    setData]    = useState({ students: [], courses: [], teachers: [], departments: [], enrollments: [] })
  const [loading, setLoading] = useState(true)
  const [error,   setError]   = useState(null)

  useEffect(() => {
    Promise.all([getAllStudents(), getAllCourses(), getAllTeachers(), getAllDepartments(), getAllEnrollments()])
      .then(([s, c, t, d, e]) => setData({ students: s.data, courses: c.data, teachers: t.data, departments: d.data, enrollments: e.data }))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  const activeStudents = data.students.filter(s => s.status === 'ACTIVE').length
  const passRate = data.enrollments.length
    ? Math.round((data.enrollments.filter(e => e.status === 'PASSED').length / data.enrollments.length) * 100)
    : 0

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-2xl font-bold text-[var(--text-heading)]">Dashboard</h1>
        <p className="text-sm text-[var(--text-muted)] mt-1">Welcome back, Admin. Here's what's happening.</p>
      </div>

      {error && <Alert variant="danger" title="Backend not connected">{error} — make sure Spring Boot is running on port 8080.</Alert>}

      {/* Stat Cards */}
      <Grid cols={4}>
        <StatCard label="Total Students"  value={loading ? '...' : data.students.length}    icon={<FiUsers />}      trend={{ value: `${activeStudents} active`, up: true }} />
        <StatCard label="Courses"         value={loading ? '...' : data.courses.length}     icon={<FiBook />}       trend={{ value: 'this semester', up: true }} />
        <StatCard label="Teachers"        value={loading ? '...' : data.teachers.length}    icon={<FiAward />}      trend={{ value: 'on staff', up: true }} />
        <StatCard label="Pass Rate"       value={loading ? '...' : `${passRate}%`}          icon={<FiTrendingUp />} trend={{ value: `${data.enrollments.length} enrollments`, up: passRate >= 50 }} />
      </Grid>

      {/* Quick nav cards */}
      <Grid cols={4}>
        {[
          { label: 'Students',    to: '/dashboard/students',    icon: FiUsers,      count: data.students.length    },
          { label: 'Courses',     to: '/dashboard/courses',     icon: FiBook,       count: data.courses.length     },
          { label: 'Teachers',    to: '/dashboard/teachers',    icon: FiAward,      count: data.teachers.length    },
          { label: 'Departments', to: '/dashboard/departments', icon: FiLayers,     count: data.departments.length },
        ].map(({ label, to, icon: Icon, count }) => (
          <button
            key={to}
            onClick={() => navigate(to)}
            className="flex items-center justify-between p-4 bg-[var(--surface)] border border-[var(--border)] rounded-[var(--radius-md)] hover:border-[var(--accent)] hover:shadow-[var(--shadow)] transition-all cursor-pointer text-left"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-[var(--radius)] bg-[var(--accent-light)] text-[var(--accent)] flex items-center justify-center">
                <Icon size={16} />
              </div>
              <div>
                <p className="text-sm font-semibold text-[var(--text-heading)]">{label}</p>
                <p className="text-xs text-[var(--text-muted)]">{loading ? '...' : count} records</p>
              </div>
            </div>
            <FiArrowRight size={14} className="text-[var(--text-muted)]" />
          </button>
        ))}
      </Grid>

      {/* Recent tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <HeaderCard
          title="Recent Students"
          subtitle={`${data.students.length} total`}
          actions={<Button variant="ghost" size="sm" onClick={() => navigate('/dashboard/students')}>View all <FiArrowRight size={13} /></Button>}
        >
          <Table columns={studentCols} data={data.students.slice(0, 5)} loading={loading} emptyMessage="No students yet." />
        </HeaderCard>

        <HeaderCard
          title="Recent Enrollments"
          subtitle={`${data.enrollments.length} total`}
          actions={<Button variant="ghost" size="sm" onClick={() => navigate('/dashboard/enrollments')}>View all <FiArrowRight size={13} /></Button>}
        >
          <Table columns={enrollCols} data={data.enrollments.slice(0, 5)} loading={loading} emptyMessage="No enrollments yet." />
        </HeaderCard>
      </div>
    </div>
  )
}
