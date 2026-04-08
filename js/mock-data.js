// Mock Data for Adviser Portal
// All data is hardcoded with realistic sample values

const mockData = {
    // Current logged-in adviser
    currentUser: {
        id: 'prof-001',
        school_id: 'P001',
        email: 'prof.santos@dlsu.edu.ph',
        first_name: 'Dr. Antonio',
        last_name: 'Santos',
        role: 'adviser',
        department: 'CENG',
        max_advisees: 50,
        status: 'active',
        gender: 'Male',
        phone: '09181234567',
        date_of_birth: '1968-06-20'
    },

    // Advisees for this adviser
    advisees: [
        { id: 'student-001', school_id: '221234567', email: '221234567@dlsu.edu.ph', first_name: 'Juan', last_name: 'Dela Cruz', program: 'BSCpE', year_level: 4, is_cleared: false, failed_units: 0, status: 'active' },
        { id: 'student-002', school_id: '221234568', email: '221234568@dlsu.edu.ph', first_name: 'Maria', last_name: 'Garcia', program: 'BSCpE', year_level: 3, is_cleared: true, failed_units: 0, status: 'active' },
        { id: 'student-006', school_id: '221234572', email: '221234572@dlsu.edu.ph', first_name: 'Ana', last_name: 'Morales', program: 'BSCpE', year_level: 2, is_cleared: false, failed_units: 0, status: 'active' },
    ],

    // All students in system (for references)
    allStudents: [
        { id: 'student-001', school_id: '221234567', email: '221234567@dlsu.edu.ph', first_name: 'Juan', last_name: 'Dela Cruz', program: 'BSCpE', year_level: 4, adviser_id: 'prof-001', is_cleared: false, failed_units: 0 },
        { id: 'student-002', school_id: '221234568', email: '221234568@dlsu.edu.ph', first_name: 'Maria', last_name: 'Garcia', program: 'BSCpE', year_level: 3, adviser_id: 'prof-001', is_cleared: true, failed_units: 0 },
        { id: 'student-003', school_id: '221234569', email: '221234569@dlsu.edu.ph', first_name: 'Carlos', last_name: 'Reyes', program: 'BSECE', year_level: 2, adviser_id: 'prof-002', is_cleared: false, failed_units: 3 },
        { id: 'student-004', school_id: '221234570', email: '221234570@dlsu.edu.ph', first_name: 'Rosa', last_name: 'Fernandez', program: 'BSCpE', year_level: 1, adviser_id: 'prof-003', is_cleared: false, failed_units: 0 },
        { id: 'student-005', school_id: '221234571', email: '221234571@dlsu.edu.ph', first_name: 'Ramon', last_name: 'Torres', program: 'BSECE', year_level: 4, adviser_id: 'prof-002', is_cleared: false, failed_units: 6 },
        { id: 'student-006', school_id: '221234572', email: '221234572@dlsu.edu.ph', first_name: 'Ana', last_name: 'Morales', program: 'BSCpE', year_level: 2, adviser_id: 'prof-001', is_cleared: false, failed_units: 0 },
        { id: 'student-007', school_id: '221234573', email: '221234573@dlsu.edu.ph', first_name: 'Luis', last_name: 'Gonzales', program: 'BSECE', year_level: 3, adviser_id: 'prof-002', is_cleared: false, failed_units: 9 },
        { id: 'student-008', school_id: '221234574', email: '221234574@dlsu.edu.ph', first_name: 'Sofia', last_name: 'Villanueva', program: 'BSCpE', year_level: 3, adviser_id: 'prof-003', is_cleared: false, failed_units: 0 },
    ],

    // Academic terms
    terms: [
        { id: 'term-001', term_name: 'First Semester', academic_year: '2024-2025', is_active: true, deadline_date: '2024-09-15' },
        { id: 'term-002', term_name: 'Second Semester', academic_year: '2024-2025', is_active: false, deadline_date: '2025-01-30' },
        { id: 'term-003', term_name: 'Summer Semester', academic_year: '2024-2025', is_active: false, deadline_date: '2025-05-15' },
    ],

    // Course catalog
    courses: [
        { id: 'course-001', code: 'CENG150', title: 'Programming I', units: 3, term: '1', program: 'BSCpE', year_level: 1, prerequisite: null },
        { id: 'course-002', code: 'CENG151', title: 'Discrete Mathematics', units: 3, term: '1', program: 'BSCpE', year_level: 1, prerequisite: null },
        { id: 'course-003', code: 'CENG250', title: 'Programming II', units: 3, term: '2', program: 'BSCpE', year_level: 2, prerequisite: 'CENG150' },
        { id: 'course-004', code: 'CENG251', title: 'Data Structures', units: 3, term: '2', program: 'BSCpE', year_level: 2, prerequisite: 'CENG150' },
        { id: 'course-005', code: 'CENG350', title: 'Algorithms', units: 3, term: '1', program: 'BSCpE', year_level: 3, prerequisite: 'CENG251' },
        { id: 'course-006', code: 'CENG351', title: 'Operating Systems', units: 3, term: '1', program: 'BSCpE', year_level: 3, prerequisite: 'CENG250' },
        { id: 'course-007', code: 'CENG450', title: 'Capstone Project', units: 6, term: '1', program: 'BSCpE', year_level: 4, prerequisite: 'CENG351' },
        { id: 'course-008', code: 'EEEE150', title: 'Circuit Analysis I', units: 3, term: '1', program: 'BSECE', year_level: 1, prerequisite: null },
        { id: 'course-009', code: 'EEEE151', title: 'Digital Electronics', units: 3, term: '1', program: 'BSECE', year_level: 1, prerequisite: null },
        { id: 'course-010', code: 'EEEE250', title: 'Circuit Analysis II', units: 3, term: '2', program: 'BSECE', year_level: 2, prerequisite: 'EEEE150' },
    ],

    // Academic records for advisees
    academicRecords: [
        { id: 'rec-001', student_id: 'student-001', term_id: 'term-001', course_id: 'course-007', status: 'enrolled', grade: null },
        { id: 'rec-002', student_id: 'student-002', term_id: 'term-001', course_id: 'course-005', status: 'completed', grade: '3.5' },
        { id: 'rec-003', student_id: 'student-006', term_id: 'term-001', course_id: 'course-003', status: 'enrolled', grade: null },
    ],

    // Advising forms
    advisingForms: [
        { id: 'form-001', student_id: 'student-001', adviser_id: 'prof-001', term_id: 'term-001', status: 'pending', submitted_at: '2024-09-01', meeting_preference: 'In-person', notes: 'Need to discuss capstone project timeline', adviser_remarks: null, study_plan_id: 'plan-001' },
        { id: 'form-002', student_id: 'student-002', adviser_id: 'prof-001', term_id: 'term-001', status: 'approved', submitted_at: '2024-08-25', meeting_preference: 'Online', notes: 'On track for graduation', adviser_remarks: 'Approved. Excellent progress.', study_plan_id: 'plan-002' },
        { id: 'form-003', student_id: 'student-006', adviser_id: 'prof-001', term_id: 'term-001', status: 'pending', submitted_at: '2024-09-05', meeting_preference: 'In-person', notes: 'First time advising student', adviser_remarks: null, study_plan_id: 'plan-003' },
    ],

    // Study plans
    studyPlans: [
        { id: 'plan-001', student_id: 'student-001', term_id: 'term-001', status: 'pending', meeting_preference: 'In-person', notes: 'Capstone project focus' },
        { id: 'plan-002', student_id: 'student-002', term_id: 'term-001', status: 'approved', meeting_preference: 'Online', notes: 'Graduation track' },
        { id: 'plan-003', student_id: 'student-006', term_id: 'term-001', status: 'pending', meeting_preference: 'In-person', notes: 'Regular courses' },
    ],

    // Study plan courses
    studyPlanCourses: [
        { id: 'spc-001', plan_id: 'plan-001', course_id: 'course-007', type: 'current' },
        { id: 'spc-002', plan_id: 'plan-002', course_id: 'course-005', type: 'current' },
        { id: 'spc-003', plan_id: 'plan-002', course_id: 'course-006', type: 'current' },
        { id: 'spc-004', plan_id: 'plan-003', course_id: 'course-003', type: 'current' },
        { id: 'spc-005', plan_id: 'plan-003', course_id: 'course-004', type: 'current' },
    ],

    // Appointment availability
    availabilitySlots: [
        { id: 'slot-001', adviser_id: 'prof-001', slot_date: '2024-09-12', start_time: '09:00', end_time: '10:00', is_booked: false, slot_type: 'consultation' },
        { id: 'slot-002', adviser_id: 'prof-001', slot_date: '2024-09-12', start_time: '10:00', end_time: '11:00', is_booked: true, slot_type: 'consultation' },
        { id: 'slot-003', adviser_id: 'prof-001', slot_date: '2024-09-12', start_time: '14:00', end_time: '15:00', is_booked: false, slot_type: 'consultation' },
        { id: 'slot-004', adviser_id: 'prof-001', slot_date: '2024-09-13', start_time: '09:00', end_time: '10:00', is_booked: false, slot_type: 'consultation' },
        { id: 'slot-005', adviser_id: 'prof-001', slot_date: '2024-09-13', start_time: '15:00', end_time: '16:00', is_booked: false, slot_type: 'consultation' },
    ],

    // Appointments
    appointments: [
        { id: 'appt-001', student_id: 'student-001', adviser_id: 'prof-001', appointment_date: '2024-09-12T10:00', status: 'scheduled', purpose: 'Capstone project discussion' },
        { id: 'appt-002', student_id: 'student-006', adviser_id: 'prof-001', appointment_date: '2024-09-15T11:00', status: 'completed', purpose: 'Course selection guidance' },
    ],

    // Student concerns
    concerns: [
        { id: 'concern-001', student_id: 'student-001', adviser_id: 'prof-001', subject: 'Capstone project timeline', message: 'I am worried about meeting the deadline for my capstone project', status: 'active', created_at: '2024-09-08T14:30:00' },
        { id: 'concern-002', student_id: 'student-006', adviser_id: 'prof-001', subject: 'Course difficulty', message: 'Data Structures is more difficult than expected', status: 'resolved', created_at: '2024-09-05T10:15:00' },
    ],

    // Concern replies
    concernReplies: [
        { id: 'reply-001', concern_id: 'concern-001', sender_id: 'prof-001', sender_role: 'adviser', message: 'Let\'s schedule a meeting to discuss your timeline and create a plan', created_at: '2024-09-08T16:00:00' },
        { id: 'reply-002', concern_id: 'concern-002', sender_id: 'prof-001', sender_role: 'adviser', message: 'I recommend attending the additional tutorials offered next week', created_at: '2024-09-06T09:30:00' },
    ],

    // Notifications
    notifications: [
        { id: 'notif-001', user_id: 'prof-001', title: 'New Advising Form', message: 'Juan Dela Cruz submitted an advising form', type: 'form_submission', is_read: false, created_at: '2024-09-10T10:30:00' },
        { id: 'notif-002', user_id: 'prof-001', title: 'Appointment Scheduled', message: 'Student has scheduled an appointment', type: 'appointment', is_read: true, created_at: '2024-09-09T14:15:00' },
        { id: 'notif-003', user_id: 'prof-001', title: 'Form Deadline Reminder', message: '2 students have not yet submitted advising forms', type: 'reminder', is_read: false, created_at: '2024-09-10T08:00:00' },
    ],

    // Utility functions
    getCurrentTerm() {
        return this.terms.find(t => t.is_active);
    },

    getStudentById(id) {
        return this.allStudents.find(s => s.id === id);
    },

    getAdviseeById(id) {
        return this.advisees.find(a => a.id === id);
    },

    getCourseById(id) {
        return this.courses.find(c => c.id === id);
    },

    getAdvisingFormsByStudent(student_id) {
        return this.advisingForms.filter(f => f.student_id === student_id);
    },

    getStudyPlanById(id) {
        return this.studyPlans.find(p => p.id === id);
    },

    getStudyPlanCourses(plan_id) {
        return this.studyPlanCourses.filter(spc => spc.plan_id === plan_id);
    },

    getAcademicRecordsByStudent(student_id) {
        return this.academicRecords.filter(r => r.student_id === student_id);
    },

    getAvailableSlots(adviser_id) {
        return this.availabilitySlots.filter(s => s.adviser_id === adviser_id && !s.is_booked);
    },

    getAppointmentsByAdvisee(student_id) {
        return this.appointments.filter(a => a.student_id === student_id);
    },

    getConcernsByAdviser(adviser_id) {
        return this.concerns.filter(c => c.adviser_id === adviser_id);
    },

    getConcernById(id) {
        return this.concerns.find(c => c.id === id);
    },

    getConcernReplies(concern_id) {
        return this.concernReplies.filter(r => r.concern_id === concern_id);
    },

    getAdviseeSubmissionStatus(student_id, term_id) {
        const form = this.advisingForms.find(f => f.student_id === student_id && f.term_id === term_id);
        return form ? form.status : 'not_submitted';
    }
};
