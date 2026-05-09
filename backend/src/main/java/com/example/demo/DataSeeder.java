package com.example.demo;

import com.example.demo.course.Course;
import com.example.demo.course.CourseRepository;
import com.example.demo.department.Department;
import com.example.demo.department.DepartmentRepository;
import com.example.demo.enrollment.Enrollment;
import com.example.demo.enrollment.EnrollmentRepository;
import com.example.demo.location.Location;
import com.example.demo.location.LocationRepository;
import com.example.demo.student.Student;
import com.example.demo.student.StudentRepository;
import com.example.demo.teacher.Teacher;
import com.example.demo.teacher.TeacherRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.util.List;

@Component
@RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {

    private final LocationRepository   locationRepo;
    private final DepartmentRepository departmentRepo;
    private final TeacherRepository    teacherRepo;
    private final CourseRepository     courseRepo;
    private final StudentRepository    studentRepo;
    private final EnrollmentRepository enrollmentRepo;

    @Override
    public void run(String... args) {
        // Only seed if database is empty
        if (studentRepo.count() > 0) return;

        // ── Locations ──────────────────────────────────────────────
        Location kigali   = loc("Kigali",    Location.LocationType.PROVINCE, null);
        Location northern = loc("Northern",  Location.LocationType.PROVINCE, null);
        Location southern = loc("Southern",  Location.LocationType.PROVINCE, null);

        Location gasabo   = loc("Gasabo",    Location.LocationType.DISTRICT, kigali);
        Location kicukiro = loc("Kicukiro",  Location.LocationType.DISTRICT, kigali);
        Location nyarugenge = loc("Nyarugenge", Location.LocationType.DISTRICT, kigali);
        Location musanze  = loc("Musanze",   Location.LocationType.DISTRICT, northern);
        Location huye     = loc("Huye",      Location.LocationType.DISTRICT, southern);

        Location kimironko = loc("Kimironko", Location.LocationType.SECTOR, gasabo);
        Location remera    = loc("Remera",    Location.LocationType.SECTOR, gasabo);
        Location niboye    = loc("Niboye",    Location.LocationType.SECTOR, kicukiro);
        Location muhima    = loc("Muhima",    Location.LocationType.SECTOR, nyarugenge);

        Location bibare  = loc("Bibare",   Location.LocationType.VILLAGE, kimironko);
        Location kibagabaga = loc("Kibagabaga", Location.LocationType.VILLAGE, kimironko);
        Location gatenga = loc("Gatenga",  Location.LocationType.VILLAGE, niboye);
        Location nyamirambo = loc("Nyamirambo", Location.LocationType.VILLAGE, muhima);

        // ── Departments ────────────────────────────────────────────
        Department cs   = dept("Computer Science",  "CS");
        Department math = dept("Mathematics",       "MATH");
        Department eng  = dept("English & Languages","ENG");
        Department sci  = dept("Natural Sciences",  "SCI");
        Department bus  = dept("Business Studies",  "BUS");

        // ── Teachers ───────────────────────────────────────────────
        Teacher t1 = teacher("Marie",    "Uwimana",   "m.uwimana@school.rw",   Teacher.TeacherStatus.ACTIVE,    cs);
        Teacher t2 = teacher("Emmanuel", "Nkurunziza","e.nkurunziza@school.rw",Teacher.TeacherStatus.ACTIVE,    math);
        Teacher t3 = teacher("Claudine", "Mukamana",  "c.mukamana@school.rw",  Teacher.TeacherStatus.ACTIVE,    eng);
        Teacher t4 = teacher("Patrick",  "Habimana",  "p.habimana@school.rw",  Teacher.TeacherStatus.ON_LEAVE,  sci);
        Teacher t5 = teacher("Solange",  "Ingabire",  "s.ingabire@school.rw",  Teacher.TeacherStatus.ACTIVE,    bus);

        // ── Courses ────────────────────────────────────────────────
        Course c1 = course("Intro to Programming",  "CS101",   3, Course.CourseStatus.ACTIVE,   cs,   t1);
        Course c2 = course("Data Structures",       "CS201",   3, Course.CourseStatus.ACTIVE,   cs,   t1);
        Course c3 = course("Calculus I",            "MATH101", 4, Course.CourseStatus.ACTIVE,   math, t2);
        Course c4 = course("Linear Algebra",        "MATH201", 3, Course.CourseStatus.ACTIVE,   math, t2);
        Course c5 = course("English Composition",   "ENG101",  2, Course.CourseStatus.ACTIVE,   eng,  t3);
        Course c6 = course("Technical Writing",     "ENG201",  2, Course.CourseStatus.INACTIVE, eng,  t3);
        Course c7 = course("Biology",               "SCI101",  3, Course.CourseStatus.ACTIVE,   sci,  t4);
        Course c8 = course("Entrepreneurship",      "BUS101",  3, Course.CourseStatus.ACTIVE,   bus,  t5);

        // ── Students ───────────────────────────────────────────────
        Student s1  = student("Jean",     "Mutabazi",    "jean@school.rw",     LocalDate.of(2002,3,15),  Student.StudentStatus.ACTIVE,    bibare);
        Student s2  = student("Amina",    "Uwase",       "amina@school.rw",    LocalDate.of(2001,7,22),  Student.StudentStatus.ACTIVE,    kibagabaga);
        Student s3  = student("Eric",     "Habimana",    "eric@school.rw",     LocalDate.of(2003,1,10),  Student.StudentStatus.SUSPENDED, gatenga);
        Student s4  = student("Grace",    "Ingabire",    "grace@school.rw",    LocalDate.of(2000,11,5),  Student.StudentStatus.GRADUATED, nyamirambo);
        Student s5  = student("Patrick",  "Nkurunziza",  "patrick@school.rw",  LocalDate.of(2002,6,18),  Student.StudentStatus.ACTIVE,    bibare);
        Student s6  = student("Diane",    "Mukamana",    "diane@school.rw",    LocalDate.of(2001,9,30),  Student.StudentStatus.ACTIVE,    kibagabaga);
        Student s7  = student("Claude",   "Bizimana",    "claude@school.rw",   LocalDate.of(2003,4,12),  Student.StudentStatus.ACTIVE,    gatenga);
        Student s8  = student("Solange",  "Uwimana",     "solange@school.rw",  LocalDate.of(2000,2,28),  Student.StudentStatus.GRADUATED, bibare);
        Student s9  = student("Thierry",  "Ndayishimiye","thierry@school.rw",  LocalDate.of(2002,8,7),   Student.StudentStatus.ACTIVE,    nyamirambo);
        Student s10 = student("Clarisse", "Mukamurenzi", "clarisse@school.rw", LocalDate.of(2001,12,20), Student.StudentStatus.ACTIVE,    kibagabaga);

        // ── Enrollments ────────────────────────────────────────────
        enroll(s1, c1, 87.0,  Enrollment.EnrollmentStatus.PASSED,   LocalDate.of(2024,1,15));
        enroll(s1, c3, 72.0,  Enrollment.EnrollmentStatus.PASSED,   LocalDate.of(2024,1,15));
        enroll(s2, c1, 91.0,  Enrollment.EnrollmentStatus.PASSED,   LocalDate.of(2024,1,16));
        enroll(s2, c5, 65.0,  Enrollment.EnrollmentStatus.PASSED,   LocalDate.of(2024,1,16));
        enroll(s3, c2, 40.0,  Enrollment.EnrollmentStatus.FAILED,   LocalDate.of(2024,1,17));
        enroll(s3, c7, null,  Enrollment.EnrollmentStatus.DROPPED,  LocalDate.of(2024,1,17));
        enroll(s4, c1, 95.0,  Enrollment.EnrollmentStatus.PASSED,   LocalDate.of(2023,1,10));
        enroll(s4, c3, 88.0,  Enrollment.EnrollmentStatus.PASSED,   LocalDate.of(2023,1,10));
        enroll(s5, c1, null,  Enrollment.EnrollmentStatus.ENROLLED, LocalDate.of(2024,9,1));
        enroll(s5, c4, null,  Enrollment.EnrollmentStatus.ENROLLED, LocalDate.of(2024,9,1));
        enroll(s6, c5, 78.0,  Enrollment.EnrollmentStatus.PASSED,   LocalDate.of(2024,1,20));
        enroll(s6, c8, null,  Enrollment.EnrollmentStatus.ENROLLED, LocalDate.of(2024,9,2));
        enroll(s7, c2, 55.0,  Enrollment.EnrollmentStatus.PASSED,   LocalDate.of(2024,1,21));
        enroll(s8, c1, 99.0,  Enrollment.EnrollmentStatus.PASSED,   LocalDate.of(2023,1,12));
        enroll(s9, c3, null,  Enrollment.EnrollmentStatus.ENROLLED, LocalDate.of(2024,9,3));
        enroll(s10,c5, null,  Enrollment.EnrollmentStatus.ENROLLED, LocalDate.of(2024,9,4));

        System.out.println("✅ Database seeded with school data.");
    }

    // ── helpers ────────────────────────────────────────────────────
    private Location loc(String name, Location.LocationType type, Location parent) {
        Location l = new Location();
        l.setName(name); l.setType(type); l.setParent(parent);
        return locationRepo.save(l);
    }

    private Department dept(String name, String code) {
        Department d = new Department();
        d.setName(name); d.setCode(code);
        return departmentRepo.save(d);
    }

    private Teacher teacher(String first, String last, String email, Teacher.TeacherStatus status, Department dept) {
        Teacher t = new Teacher();
        t.setFirstName(first); t.setLastName(last); t.setEmail(email);
        t.setStatus(status); t.setDepartment(dept);
        return teacherRepo.save(t);
    }

    private Course course(String title, String code, int credits, Course.CourseStatus status, Department dept, Teacher teacher) {
        Course c = new Course();
        c.setTitle(title); c.setCode(code); c.setCredits(credits);
        c.setStatus(status); c.setDepartment(dept); c.setTeacher(teacher);
        return courseRepo.save(c);
    }

    private Student student(String first, String last, String email, LocalDate dob, Student.StudentStatus status, Location location) {
        Student s = new Student();
        s.setFirstName(first); s.setLastName(last); s.setEmail(email);
        s.setDateOfBirth(dob); s.setStatus(status); s.setLocation(location);
        return studentRepo.save(s);
    }

    private void enroll(Student student, Course course, Double grade, Enrollment.EnrollmentStatus status, LocalDate date) {
        Enrollment e = new Enrollment();
        e.setStudent(student); e.setCourse(course);
        e.setGrade(grade); e.setStatus(status); e.setEnrolledAt(date);
        enrollmentRepo.save(e);
    }
}
