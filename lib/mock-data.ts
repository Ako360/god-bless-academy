import { Student, StaffMember, SchoolClass, Subject, GradeEntry, AttendanceRecord, StaffAttendance, BehaviorIncident, ActivityLogEntry, TimetableEntry, User, SchoolSettings, AcademicYear, RolePermissions } from './types';

// ---- School Settings ----
export const schoolSettings: SchoolSettings = {
  schoolName: 'God Bless Academy',
  motto: 'Excellence Through Faith and Knowledge',
  address: 'P.O. Box 123, Tema, Greater Accra Region',
  phone: '+233 24 456 7890',
  email: 'info@godblessacademy.edu.gh',
  region: 'Greater Accra',
  district: 'Tema Metropolitan',
  currentAcademicYear: '2025/2026',
  currentTerm: 'Term 2',
  gradingScale: [
    { grade: 1, minScore: 80, maxScore: 100, remark: 'Excellent' },
    { grade: 2, minScore: 70, maxScore: 79, remark: 'Very Good' },
    { grade: 3, minScore: 60, maxScore: 69, remark: 'Good' },
    { grade: 4, minScore: 50, maxScore: 59, remark: 'Credit' },
    { grade: 5, minScore: 40, maxScore: 49, remark: 'Pass' },
    { grade: 6, minScore: 30, maxScore: 39, remark: 'Weak Pass' },
    { grade: 7, minScore: 0, maxScore: 29, remark: 'Fail' },
  ],
};

export const academicYears: AcademicYear[] = [
  {
    id: 'ay-1', name: '2025/2026', startDate: '2025-09-15', endDate: '2026-07-12', isCurrent: true,
    terms: [
      { id: 't-1', name: 'Term 1', startDate: '2025-09-15', endDate: '2025-12-20', isCurrent: false },
      { id: 't-2', name: 'Term 2', startDate: '2026-01-10', endDate: '2026-04-05', isCurrent: true },
      { id: 't-3', name: 'Term 3', startDate: '2026-04-25', endDate: '2026-07-12', isCurrent: false },
    ],
  },
];

// ---- Users ----
export const users: User[] = [
  { id: 'u-1', firstName: 'Kwame', lastName: 'Mensah', email: 'kwame@gba.edu.gh', phone: '+233241234567', role: 'admin', status: 'active', createdAt: '2024-01-15', lastLogin: '2026-05-01' },
  { id: 'u-2', firstName: 'Abena', lastName: 'Osei', email: 'abena@gba.edu.gh', phone: '+233242345678', role: 'teacher', status: 'active', createdAt: '2024-03-10', lastLogin: '2026-05-01' },
  { id: 'u-3', firstName: 'Kofi', lastName: 'Asante', email: 'kofi@gba.edu.gh', phone: '+233243456789', role: 'teacher', status: 'active', createdAt: '2024-03-10', lastLogin: '2026-04-30' },
  { id: 'u-4', firstName: 'Ama', lastName: 'Darko', email: 'ama@gba.edu.gh', phone: '+233244567890', role: 'accountant', status: 'active', createdAt: '2024-06-01', lastLogin: '2026-05-01' },
  { id: 'u-5', firstName: 'Yaw', lastName: 'Boateng', email: 'yaw@parent.com', phone: '+233245678901', role: 'parent', status: 'active', createdAt: '2025-01-20' },
  { id: 'u-6', firstName: 'Efua', lastName: 'Ankrah', email: 'efua@gba.edu.gh', phone: '+233246789012', role: 'teacher', status: 'active', createdAt: '2024-09-01', lastLogin: '2026-04-29' },
  { id: 'u-7', firstName: 'Kwesi', lastName: 'Appiah', email: 'kwesi@parent.com', phone: '+233247890123', role: 'parent', status: 'active', createdAt: '2025-03-15' },
  { id: 'u-8', firstName: 'Akua', lastName: 'Frimpong', email: 'akua@gba.edu.gh', phone: '+233248901234', role: 'teacher', status: 'inactive', createdAt: '2024-01-15' },
];

// ---- Staff ----
export const staff: StaffMember[] = [
  { id: 'u-1', firstName: 'Kwame', lastName: 'Mensah', email: 'kwame@gba.edu.gh', phone: '+233241234567', role: 'admin', status: 'active', createdAt: '2024-01-15', lastLogin: '2026-05-01', staffId: 'GBA-001', qualification: 'M.Ed Administration', department: 'Administration', dateJoined: '2020-01-10', salary: 5500 },
  { id: 'u-2', firstName: 'Abena', lastName: 'Osei', email: 'abena@gba.edu.gh', phone: '+233242345678', role: 'teacher', status: 'active', createdAt: '2024-03-10', lastLogin: '2026-05-01', staffId: 'GBA-002', qualification: 'B.Ed Mathematics', department: 'Academics', dateJoined: '2021-09-01', salary: 3800, subjects: ['Mathematics', 'ICT'], classAssigned: 'JHS 2' },
  { id: 'u-3', firstName: 'Kofi', lastName: 'Asante', email: 'kofi@gba.edu.gh', phone: '+233243456789', role: 'teacher', status: 'active', createdAt: '2024-03-10', lastLogin: '2026-04-30', staffId: 'GBA-003', qualification: 'B.Ed English', department: 'Academics', dateJoined: '2022-01-05', salary: 3600, subjects: ['English Language', 'Literature'], classAssigned: 'Class 5' },
  { id: 'u-4', firstName: 'Ama', lastName: 'Darko', email: 'ama@gba.edu.gh', phone: '+233244567890', role: 'accountant', status: 'active', createdAt: '2024-06-01', lastLogin: '2026-05-01', staffId: 'GBA-004', qualification: 'BSc Accounting', department: 'Finance', dateJoined: '2023-02-14', salary: 4200 },
  { id: 'u-6', firstName: 'Efua', lastName: 'Ankrah', email: 'efua@gba.edu.gh', phone: '+233246789012', role: 'teacher', status: 'active', createdAt: '2024-09-01', lastLogin: '2026-04-29', staffId: 'GBA-005', qualification: 'Diploma in ECE', department: 'KG', dateJoined: '2023-09-01', salary: 2800, subjects: ['Numeracy', 'Literacy'], classAssigned: 'KG 1' },
];

// ---- School Classes ----
export const schoolClasses: SchoolClass[] = [
  { id: 'c-1', name: 'KG 1', level: 'KG', classTeacher: 'Efua Ankrah', studentCount: 28, room: 'Block A - R1', capacity: 35 },
  { id: 'c-2', name: 'KG 2', level: 'KG', classTeacher: 'Grace Owusu', studentCount: 25, room: 'Block A - R2', capacity: 35 },
  { id: 'c-3', name: 'Class 1', level: 'Primary', classTeacher: 'Daniel Tetteh', studentCount: 32, room: 'Block B - R1', capacity: 40 },
  { id: 'c-4', name: 'Class 2', level: 'Primary', classTeacher: 'Lydia Adjei', studentCount: 30, room: 'Block B - R2', capacity: 40 },
  { id: 'c-5', name: 'Class 3', level: 'Primary', classTeacher: 'Samuel Ofori', studentCount: 35, room: 'Block B - R3', capacity: 40 },
  { id: 'c-6', name: 'Class 4', level: 'Primary', classTeacher: 'Rita Mensah', studentCount: 33, room: 'Block C - R1', capacity: 40 },
  { id: 'c-7', name: 'Class 5', level: 'Primary', classTeacher: 'Kofi Asante', studentCount: 31, room: 'Block C - R2', capacity: 40 },
  { id: 'c-8', name: 'Class 6', level: 'Primary', classTeacher: 'Joyce Boadu', studentCount: 29, room: 'Block C - R3', capacity: 40 },
  { id: 'c-9', name: 'JHS 1', level: 'JHS', classTeacher: 'Peter Amoah', studentCount: 38, room: 'Block D - R1', capacity: 45 },
  { id: 'c-10', name: 'JHS 2', level: 'JHS', classTeacher: 'Abena Osei', studentCount: 36, room: 'Block D - R2', capacity: 45 },
  { id: 'c-11', name: 'JHS 3', level: 'JHS', classTeacher: 'Michael Gyamfi', studentCount: 34, room: 'Block D - R3', capacity: 45 },
];

// ---- Students ----
export const students: Student[] = [
  { id: 's-1', admissionNo: 'GBA/2024/001', firstName: 'Emmanuel', lastName: 'Boateng', dateOfBirth: '2015-03-12', gender: 'male', level: 'Primary', className: 'Class 5', status: 'active', guardianName: 'Yaw Boateng', guardianPhone: '+233245678901', guardianRelation: 'Father', address: 'Tema Community 5', enrollmentDate: '2020-09-15' },
  { id: 's-2', admissionNo: 'GBA/2024/002', firstName: 'Priscilla', lastName: 'Appiah', dateOfBirth: '2014-07-22', gender: 'female', level: 'JHS', className: 'JHS 2', status: 'active', guardianName: 'Kwesi Appiah', guardianPhone: '+233247890123', guardianRelation: 'Father', address: 'Tema Community 8', enrollmentDate: '2019-09-10' },
  { id: 's-3', admissionNo: 'GBA/2024/003', firstName: 'Daniel', lastName: 'Owusu', dateOfBirth: '2016-11-05', gender: 'male', level: 'Primary', className: 'Class 3', status: 'active', guardianName: 'Mercy Owusu', guardianPhone: '+233249012345', guardianRelation: 'Mother', address: 'Ashaiman', enrollmentDate: '2022-01-12' },
  { id: 's-4', admissionNo: 'GBA/2024/004', firstName: 'Abigail', lastName: 'Mensah', dateOfBirth: '2019-02-18', gender: 'female', level: 'KG', className: 'KG 2', status: 'active', guardianName: 'Joseph Mensah', guardianPhone: '+233240123456', guardianRelation: 'Father', address: 'Tema Community 1', enrollmentDate: '2024-09-01' },
  { id: 's-5', admissionNo: 'GBA/2024/005', firstName: 'Isaac', lastName: 'Adjei', dateOfBirth: '2013-08-30', gender: 'male', level: 'JHS', className: 'JHS 3', status: 'active', guardianName: 'Comfort Adjei', guardianPhone: '+233241234500', guardianRelation: 'Mother', address: 'Tema Community 12', enrollmentDate: '2018-09-05' },
  { id: 's-6', admissionNo: 'GBA/2024/006', firstName: 'Grace', lastName: 'Tetteh', dateOfBirth: '2017-01-14', gender: 'female', level: 'Primary', className: 'Class 2', status: 'active', guardianName: 'Daniel Tetteh', guardianPhone: '+233242345600', guardianRelation: 'Father', address: 'Kpone', enrollmentDate: '2023-09-01' },
  { id: 's-7', admissionNo: 'GBA/2024/007', firstName: 'Samuel', lastName: 'Frimpong', dateOfBirth: '2015-05-20', gender: 'male', level: 'Primary', className: 'Class 4', status: 'active', guardianName: 'Akua Frimpong', guardianPhone: '+233248901234', guardianRelation: 'Mother', address: 'Tema Community 25', enrollmentDate: '2021-01-10' },
  { id: 's-8', admissionNo: 'GBA/2024/008', firstName: 'Esther', lastName: 'Gyamfi', dateOfBirth: '2014-12-08', gender: 'female', level: 'JHS', className: 'JHS 1', status: 'active', guardianName: 'Michael Gyamfi', guardianPhone: '+233243456700', guardianRelation: 'Father', address: 'Baatsona', enrollmentDate: '2019-09-02' },
  { id: 's-9', admissionNo: 'GBA/2024/009', firstName: 'Joshua', lastName: 'Amoah', dateOfBirth: '2019-06-25', gender: 'male', level: 'KG', className: 'KG 1', status: 'active', guardianName: 'Peter Amoah', guardianPhone: '+233244567800', guardianRelation: 'Father', address: 'Tema Community 3', enrollmentDate: '2025-09-01' },
  { id: 's-10', admissionNo: 'GBA/2024/010', firstName: 'Naomi', lastName: 'Boadu', dateOfBirth: '2016-04-03', gender: 'female', level: 'Primary', className: 'Class 3', status: 'active', guardianName: 'Joyce Boadu', guardianPhone: '+233245678900', guardianRelation: 'Mother', address: 'Ashaiman', enrollmentDate: '2022-09-05' },
  { id: 's-11', admissionNo: 'GBA/2024/011', firstName: 'David', lastName: 'Ofori', dateOfBirth: '2015-09-17', gender: 'male', level: 'Primary', className: 'Class 5', status: 'active', guardianName: 'Samuel Ofori', guardianPhone: '+233246789000', guardianRelation: 'Father', address: 'Tema Community 9', enrollmentDate: '2021-09-01' },
  { id: 's-12', admissionNo: 'GBA/2024/012', firstName: 'Martha', lastName: 'Asare', dateOfBirth: '2013-11-28', gender: 'female', level: 'JHS', className: 'JHS 3', status: 'active', guardianName: 'Francis Asare', guardianPhone: '+233247890100', guardianRelation: 'Father', address: 'Tema Manhean', enrollmentDate: '2018-01-15' },
];

// ---- Subjects ----
export const subjects: Subject[] = [
  { id: 'sub-1', name: 'Mathematics', code: 'MATH', level: 'Primary', teacher: 'Abena Osei' },
  { id: 'sub-2', name: 'English Language', code: 'ENG', level: 'Primary', teacher: 'Kofi Asante' },
  { id: 'sub-3', name: 'Science', code: 'SCI', level: 'Primary', teacher: 'Rita Mensah' },
  { id: 'sub-4', name: 'Social Studies', code: 'SOC', level: 'Primary', teacher: 'Samuel Ofori' },
  { id: 'sub-5', name: 'ICT', code: 'ICT', level: 'JHS', teacher: 'Abena Osei' },
  { id: 'sub-6', name: 'French', code: 'FRE', level: 'JHS', teacher: 'Peter Amoah' },
  { id: 'sub-7', name: 'Mathematics', code: 'MATH', level: 'JHS', teacher: 'Abena Osei' },
  { id: 'sub-8', name: 'English Language', code: 'ENG', level: 'JHS', teacher: 'Kofi Asante' },
  { id: 'sub-9', name: 'Integrated Science', code: 'ISCI', level: 'JHS', teacher: 'Michael Gyamfi' },
  { id: 'sub-10', name: 'Numeracy', code: 'NUM', level: 'KG', teacher: 'Efua Ankrah' },
  { id: 'sub-11', name: 'Literacy', code: 'LIT', level: 'KG', teacher: 'Grace Owusu' },
  { id: 'sub-12', name: 'Creative Arts', code: 'CRA', level: 'KG', teacher: 'Efua Ankrah' },
];

// ---- Grades ----
export const grades: GradeEntry[] = [
  { studentId: 's-1', subjectId: 'sub-1', classAssessment1: 8, classAssessment2: 9, classAssessment3: 7, examScore: 62, totalScore: 86, grade: 1, remark: 'Excellent', term: 'Term 1', academicYear: '2025/2026' },
  { studentId: 's-1', subjectId: 'sub-2', classAssessment1: 7, classAssessment2: 8, classAssessment3: 6, examScore: 55, totalScore: 76, grade: 2, remark: 'Very Good', term: 'Term 1', academicYear: '2025/2026' },
  { studentId: 's-1', subjectId: 'sub-3', classAssessment1: 6, classAssessment2: 7, classAssessment3: 8, examScore: 48, totalScore: 69, grade: 3, remark: 'Good', term: 'Term 1', academicYear: '2025/2026' },
  { studentId: 's-2', subjectId: 'sub-7', classAssessment1: 9, classAssessment2: 10, classAssessment3: 8, examScore: 65, totalScore: 92, grade: 1, remark: 'Excellent', term: 'Term 1', academicYear: '2025/2026' },
  { studentId: 's-2', subjectId: 'sub-8', classAssessment1: 8, classAssessment2: 7, classAssessment3: 9, examScore: 58, totalScore: 82, grade: 1, remark: 'Excellent', term: 'Term 1', academicYear: '2025/2026' },
  { studentId: 's-2', subjectId: 'sub-5', classAssessment1: 7, classAssessment2: 8, classAssessment3: 7, examScore: 50, totalScore: 72, grade: 2, remark: 'Very Good', term: 'Term 1', academicYear: '2025/2026' },
  { studentId: 's-5', subjectId: 'sub-7', classAssessment1: 5, classAssessment2: 6, classAssessment3: 5, examScore: 35, totalScore: 51, grade: 4, remark: 'Credit', term: 'Term 1', academicYear: '2025/2026' },
  { studentId: 's-5', subjectId: 'sub-9', classAssessment1: 8, classAssessment2: 7, classAssessment3: 8, examScore: 52, totalScore: 75, grade: 2, remark: 'Very Good', term: 'Term 1', academicYear: '2025/2026' },
];

// ---- Timetable ----
export const timetable: TimetableEntry[] = [
  { id: 'tt-1', day: 'Monday', startTime: '08:00', endTime: '09:00', subject: 'Mathematics', teacher: 'Abena Osei', className: 'JHS 2', room: 'Block D - R2' },
  { id: 'tt-2', day: 'Monday', startTime: '09:00', endTime: '10:00', subject: 'English Language', teacher: 'Kofi Asante', className: 'JHS 2', room: 'Block D - R2' },
  { id: 'tt-3', day: 'Monday', startTime: '10:30', endTime: '11:30', subject: 'Integrated Science', teacher: 'Michael Gyamfi', className: 'JHS 2', room: 'Lab 1' },
  { id: 'tt-4', day: 'Monday', startTime: '11:30', endTime: '12:30', subject: 'Social Studies', teacher: 'Samuel Ofori', className: 'JHS 2', room: 'Block D - R2' },
  { id: 'tt-5', day: 'Tuesday', startTime: '08:00', endTime: '09:00', subject: 'ICT', teacher: 'Abena Osei', className: 'JHS 2', room: 'Computer Lab' },
  { id: 'tt-6', day: 'Tuesday', startTime: '09:00', endTime: '10:00', subject: 'French', teacher: 'Peter Amoah', className: 'JHS 2', room: 'Block D - R2' },
  { id: 'tt-7', day: 'Tuesday', startTime: '10:30', endTime: '11:30', subject: 'Mathematics', teacher: 'Abena Osei', className: 'JHS 2', room: 'Block D - R2' },
  { id: 'tt-8', day: 'Wednesday', startTime: '08:00', endTime: '09:00', subject: 'English Language', teacher: 'Kofi Asante', className: 'JHS 2', room: 'Block D - R2' },
  { id: 'tt-9', day: 'Wednesday', startTime: '09:00', endTime: '10:00', subject: 'Science', teacher: 'Michael Gyamfi', className: 'JHS 2', room: 'Lab 1' },
  { id: 'tt-10', day: 'Thursday', startTime: '08:00', endTime: '09:00', subject: 'Mathematics', teacher: 'Abena Osei', className: 'Class 5', room: 'Block C - R2' },
  { id: 'tt-11', day: 'Thursday', startTime: '09:00', endTime: '10:00', subject: 'English Language', teacher: 'Kofi Asante', className: 'Class 5', room: 'Block C - R2' },
  { id: 'tt-12', day: 'Friday', startTime: '08:00', endTime: '09:00', subject: 'Numeracy', teacher: 'Efua Ankrah', className: 'KG 1', room: 'Block A - R1' },
  { id: 'tt-13', day: 'Friday', startTime: '09:00', endTime: '09:45', subject: 'Literacy', teacher: 'Efua Ankrah', className: 'KG 1', room: 'Block A - R1' },
  { id: 'tt-14', day: 'Friday', startTime: '10:15', endTime: '11:00', subject: 'Creative Arts', teacher: 'Efua Ankrah', className: 'KG 1', room: 'Block A - R1' },
];

// ---- Attendance Records ----
export const attendanceRecords: AttendanceRecord[] = [
  { id: 'a-1', date: '2026-04-28', studentId: 's-1', studentName: 'Emmanuel Boateng', className: 'Class 5', status: 'present', markedBy: 'Kofi Asante' },
  { id: 'a-2', date: '2026-04-28', studentId: 's-2', studentName: 'Priscilla Appiah', className: 'JHS 2', status: 'present', markedBy: 'Abena Osei' },
  { id: 'a-3', date: '2026-04-28', studentId: 's-3', studentName: 'Daniel Owusu', className: 'Class 3', status: 'absent', notes: 'Sick - malaria', markedBy: 'Samuel Ofori' },
  { id: 'a-4', date: '2026-04-28', studentId: 's-4', studentName: 'Abigail Mensah', className: 'KG 2', status: 'present', markedBy: 'Grace Owusu' },
  { id: 'a-5', date: '2026-04-28', studentId: 's-5', studentName: 'Isaac Adjei', className: 'JHS 3', status: 'late', notes: 'Traffic', markedBy: 'Michael Gyamfi' },
  { id: 'a-6', date: '2026-04-28', studentId: 's-6', studentName: 'Grace Tetteh', className: 'Class 2', status: 'present', markedBy: 'Lydia Adjei' },
  { id: 'a-7', date: '2026-04-28', studentId: 's-7', studentName: 'Samuel Frimpong', className: 'Class 4', status: 'present', markedBy: 'Rita Mensah' },
  { id: 'a-8', date: '2026-04-28', studentId: 's-8', studentName: 'Esther Gyamfi', className: 'JHS 1', status: 'excused', notes: 'Family event', markedBy: 'Peter Amoah' },
  { id: 'a-9', date: '2026-04-29', studentId: 's-1', studentName: 'Emmanuel Boateng', className: 'Class 5', status: 'present', markedBy: 'Kofi Asante' },
  { id: 'a-10', date: '2026-04-29', studentId: 's-3', studentName: 'Daniel Owusu', className: 'Class 3', status: 'absent', notes: 'Still recovering', markedBy: 'Samuel Ofori' },
  { id: 'a-11', date: '2026-04-29', studentId: 's-5', studentName: 'Isaac Adjei', className: 'JHS 3', status: 'present', markedBy: 'Michael Gyamfi' },
  { id: 'a-12', date: '2026-04-29', studentId: 's-9', studentName: 'Joshua Amoah', className: 'KG 1', status: 'present', markedBy: 'Efua Ankrah' },
];

export const staffAttendance: StaffAttendance[] = [
  { id: 'sa-1', date: '2026-04-28', staffId: 'u-1', staffName: 'Kwame Mensah', status: 'present', checkIn: '07:15', checkOut: '16:30' },
  { id: 'sa-2', date: '2026-04-28', staffId: 'u-2', staffName: 'Abena Osei', status: 'present', checkIn: '07:30', checkOut: '15:45' },
  { id: 'sa-3', date: '2026-04-28', staffId: 'u-3', staffName: 'Kofi Asante', status: 'present', checkIn: '07:25', checkOut: '16:00' },
  { id: 'sa-4', date: '2026-04-28', staffId: 'u-4', staffName: 'Ama Darko', status: 'present', checkIn: '07:45', checkOut: '16:15' },
  { id: 'sa-5', date: '2026-04-28', staffId: 'u-6', staffName: 'Efua Ankrah', status: 'late', checkIn: '08:20', checkOut: '15:30' },
];

// ---- Behavior Incidents ----
export const behaviorIncidents: BehaviorIncident[] = [
  { id: 'b-1', studentId: 's-5', studentName: 'Isaac Adjei', type: 'negative', category: 'Disruption', description: 'Talking during class and refusing to stop when asked', date: '2026-04-25', reportedBy: 'Michael Gyamfi', action: 'Warning issued' },
  { id: 'b-2', studentId: 's-1', studentName: 'Emmanuel Boateng', type: 'positive', category: 'Academic Excellence', description: 'Scored highest in Mathematics quiz', date: '2026-04-26', reportedBy: 'Abena Osei' },
  { id: 'b-3', studentId: 's-2', studentName: 'Priscilla Appiah', type: 'positive', category: 'Leadership', description: 'Organized class cleanup and helped younger students', date: '2026-04-27', reportedBy: 'Abena Osei' },
  { id: 'b-4', studentId: 's-3', studentName: 'Daniel Owusu', type: 'negative', category: 'Late submission', description: 'Failed to submit homework for the third time this term', date: '2026-04-24', reportedBy: 'Samuel Ofori', action: 'Parent notified' },
];

// ---- Activity Log ----
export const activityLog: ActivityLogEntry[] = [
  { id: 'log-1', userId: 'u-1', userName: 'Kwame Mensah', userRole: 'admin', action: 'Created', module: 'Students', details: 'Added new student: Joshua Amoah (KG 1)', timestamp: '2026-04-28T08:15:00', ipAddress: '192.168.1.100' },
  { id: 'log-2', userId: 'u-2', userName: 'Abena Osei', userRole: 'teacher', action: 'Updated', module: 'Grades', details: 'Submitted Term 1 Mathematics grades for JHS 2', timestamp: '2026-04-28T10:30:00', ipAddress: '192.168.1.105' },
  { id: 'log-3', userId: 'u-4', userName: 'Ama Darko', userRole: 'accountant', action: 'Created', module: 'Finance', details: 'Generated fee invoices for Term 2', timestamp: '2026-04-27T14:20:00', ipAddress: '192.168.1.110' },
  { id: 'log-4', userId: 'u-1', userName: 'Kwame Mensah', userRole: 'admin', action: 'Updated', module: 'Settings', details: 'Updated Term 2 dates', timestamp: '2026-04-26T09:00:00', ipAddress: '192.168.1.100' },
  { id: 'log-5', userId: 'u-3', userName: 'Kofi Asante', userRole: 'teacher', action: 'Created', module: 'Attendance', details: 'Marked attendance for Class 5', timestamp: '2026-04-28T08:05:00', ipAddress: '192.168.1.108' },
  { id: 'log-6', userId: 'u-1', userName: 'Kwame Mensah', userRole: 'admin', action: 'Deleted', module: 'Users', details: 'Deactivated user: Akua Frimpong', timestamp: '2026-04-25T11:45:00', ipAddress: '192.168.1.100' },
  { id: 'log-7', userId: 'u-2', userName: 'Abena Osei', userRole: 'teacher', action: 'Updated', module: 'Behavior', details: 'Logged positive behavior for Emmanuel Boateng', timestamp: '2026-04-26T13:10:00', ipAddress: '192.168.1.105' },
];

// ---- Permissions ----
export const rolePermissions: RolePermissions[] = [
  { role: 'admin', permissions: [
    { module: 'Dashboard', read: true, write: true, delete: true },
    { module: 'Students', read: true, write: true, delete: true },
    { module: 'Academics', read: true, write: true, delete: true },
    { module: 'Attendance', read: true, write: true, delete: true },
    { module: 'Finance', read: true, write: true, delete: true },
    { module: 'Users', read: true, write: true, delete: true },
    { module: 'Settings', read: true, write: true, delete: true },
    { module: 'Reports', read: true, write: true, delete: true },
  ]},
  { role: 'teacher', permissions: [
    { module: 'Dashboard', read: true, write: false, delete: false },
    { module: 'Students', read: true, write: true, delete: false },
    { module: 'Academics', read: true, write: true, delete: false },
    { module: 'Attendance', read: true, write: true, delete: false },
    { module: 'Finance', read: false, write: false, delete: false },
    { module: 'Users', read: false, write: false, delete: false },
    { module: 'Settings', read: false, write: false, delete: false },
    { module: 'Reports', read: true, write: false, delete: false },
  ]},
  { role: 'parent', permissions: [
    { module: 'Dashboard', read: true, write: false, delete: false },
    { module: 'Students', read: true, write: false, delete: false },
    { module: 'Academics', read: true, write: false, delete: false },
    { module: 'Attendance', read: true, write: false, delete: false },
    { module: 'Finance', read: true, write: false, delete: false },
    { module: 'Users', read: false, write: false, delete: false },
    { module: 'Settings', read: false, write: false, delete: false },
    { module: 'Reports', read: true, write: false, delete: false },
  ]},
  { role: 'student', permissions: [
    { module: 'Dashboard', read: true, write: false, delete: false },
    { module: 'Students', read: false, write: false, delete: false },
    { module: 'Academics', read: true, write: false, delete: false },
    { module: 'Attendance', read: true, write: false, delete: false },
    { module: 'Finance', read: false, write: false, delete: false },
    { module: 'Users', read: false, write: false, delete: false },
    { module: 'Settings', read: false, write: false, delete: false },
    { module: 'Reports', read: true, write: false, delete: false },
  ]},
  { role: 'accountant', permissions: [
    { module: 'Dashboard', read: true, write: false, delete: false },
    { module: 'Students', read: true, write: false, delete: false },
    { module: 'Academics', read: false, write: false, delete: false },
    { module: 'Attendance', read: false, write: false, delete: false },
    { module: 'Finance', read: true, write: true, delete: true },
    { module: 'Users', read: false, write: false, delete: false },
    { module: 'Settings', read: false, write: false, delete: false },
    { module: 'Reports', read: true, write: true, delete: false },
  ]},
];

// ---- Helper functions ----
export function getGradeRemark(score: number): { grade: number; remark: string } {
  const scale = schoolSettings.gradingScale;
  for (const g of scale) {
    if (score >= g.minScore && score <= g.maxScore) {
      return { grade: g.grade, remark: g.remark };
    }
  }
  return { grade: 7, remark: 'Fail' };
}

export function getStudentsByClass(className: string): Student[] {
  return students.filter(s => s.className === className && s.status === 'active');
}

export function getStudentsByLevel(level: string): Student[] {
  return students.filter(s => s.level === level && s.status === 'active');
}

export function getClassesByLevel(level: string): SchoolClass[] {
  return schoolClasses.filter(c => c.level === level);
}

export const dashboardStats = {
  totalStudents: students.filter(s => s.status === 'active').length,
  totalStaff: staff.length,
  totalClasses: schoolClasses.length,
  kgStudents: students.filter(s => s.level === 'KG' && s.status === 'active').length,
  primaryStudents: students.filter(s => s.level === 'Primary' && s.status === 'active').length,
  jhsStudents: students.filter(s => s.level === 'JHS' && s.status === 'active').length,
  attendanceRate: 85,
  averageGrade: 2.4,
  feesCollected: 78,
};