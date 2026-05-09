import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { PageContainer } from '../components/ui/Container'
import { ImageCard } from '../components/ui/Card'
import { Grid } from '../components/ui/Container'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import Alert from '../components/ui/Alert'
import { FiArrowRight } from 'react-icons/fi'
import { getAllCourses } from '../api/courseApi'

const statusVariant = { ACTIVE: 'success', INACTIVE: 'neutral' }

export default function HomePage() {
  const navigate = useNavigate()
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)
  const [error,   setError]   = useState(null)

  useEffect(() => {
    getAllCourses()
      .then(res => setCourses(res.data))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div>
      {/* Hero */}
      <div className="bg-[var(--accent)] text-white py-24 px-6 text-center">
        <h1 className="text-4xl font-bold mb-4">Welcome to SchoolMS</h1>
        <p className="text-lg opacity-90 mb-8 max-w-xl mx-auto">
          Manage students, courses, teachers and more — all in one place.
        </p>
        <div className="flex items-center justify-center gap-3">
          <Button
            variant="secondary" size="lg"
            onClick={() => navigate('/dashboard')}
          >
            Go to Dashboard <FiArrowRight />
          </Button>
        </div>
      </div>

      <PageContainer maxWidth="lg">
        <div className="py-12 flex flex-col gap-8">

          {error && (
            <Alert variant="warning" title="Backend not connected">
              {error} — courses will show when Spring Boot is running.
            </Alert>
          )}

          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-[var(--text-heading)]">Available Courses</h2>
            <Badge variant="neutral">{courses.length} courses</Badge>
          </div>

          {loading ? (
            <Grid cols={3}>
              {[1,2,3].map(i => (
                <div key={i} className="h-64 bg-[var(--bg-muted)] rounded-[var(--radius-md)] animate-pulse" />
              ))}
            </Grid>
          ) : courses.length === 0 ? (
            <p className="text-[var(--text-muted)]">No courses found.</p>
          ) : (
            <Grid cols={3}>
              {courses.map(c => (
                <ImageCard
                  key={c.id}
                  title={c.title}
                  subtitle={`${c.code} — ${c.credits} credits`}
                  hoverable
                  footer={
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Badge variant={statusVariant[c.status]} dot>{c.status}</Badge>
                        {c.department && <span className="text-xs text-[var(--text-muted)]">{c.department.name}</span>}
                      </div>
                      <Button size="sm" variant="outline">View</Button>
                    </div>
                  }
                >
                  {c.teacher && (
                    <p className="text-sm text-[var(--text-muted)]">
                      {c.teacher.firstName} {c.teacher.lastName}
                    </p>
                  )}
                </ImageCard>
              ))}
            </Grid>
          )}
        </div>
      </PageContainer>
    </div>
  )
}
