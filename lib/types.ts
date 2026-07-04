// ============================================
// GOD BLESS ACADEMY - School Management System
// Type Definitions
// ============================================

export type UserRole = 'admin' | 'teacher' | 'parent' | 'student' | 'accountant';

export type SchoolLevel = 'KG' | 'Primary' | 'JHS';

export type StudentStatus = 'active' | 'graduated' | 'transferred' | 'suspended';

export type AttendanceStatus = 'present' | 'absent' | 'late' | 'excused';

export type BehaviorType = 'positive' | 'negative';

export type Gender = 'male' | 'female';

// ---- User & Auth ----
export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  role: UserRole;
  avatar?: string;
  status: 'active' | 'inactive';
  createdAt: string;
  lastLogin?: string;
}

export interface Permission {
  module: string;
  read: boolean;
  write: boolean;
  delete: boolean;
}

export interface RolePermissions {
  role: UserRole;
  permissions: Permission[];
}

// ---- Staff ----
export interface StaffMember extends User {
  role: 'admin' | 'teacher' | 'accountant';
  staffId: string;
  qualification: string;
  department: string;
  dateJoined: string;
  salary?: number;
  subjects?: string[];
  classAssigned?: string;
}

// ---- Student ----
export interface Student {
  id: string;
  admissionNo: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  gender: Gender;
  level: SchoolLevel;
  className: string;
  status: StudentStatus;
  guardianName: string;
  guardianPhone: string;
  guardianEmail?: string;
  guardianRelation: string;
  address: string;
  enrollmentDate: string;
  avatar?: string;
  medicalInfo?: string;
}

// ---- Academic ----
export interface Subject {
  id: string;
  name: string;
  code: string;
  level: SchoolLevel;
  teacher?: string;
}

export interface GradeEntry {
  studentId: string;
  subjectId: string;
  classAssessment1: number;
  classAssessment2: number;
  classAssessment3: number;
  examScore: number;
  totalScore: number;
  grade: number; // GES grade 1-7
  remark: string;
  term: string;
  academicYear: string;
}

export interface TimetableEntry {
  id: string;
  day: string;
  startTime: string;
  endTime: string;
  subject: string;
  teacher: string;
  className: string;
  room?: string;
}

// ---- Attendance ----
export interface AttendanceRecord {
  id: string;
  date: string;
  studentId: string;
  studentName: string;
  className: string;
  status: AttendanceStatus;
  notes?: string;
  markedBy: string;
}

export interface StaffAttendance {
  id: string;
  date: string;
  staffId: string;
  staffName: string;
  status: AttendanceStatus;
  checkIn?: string;
  checkOut?: string;
}

// ---- Behavior ----
export interface BehaviorIncident {
  id: string;
  studentId: string;
  studentName: string;
  type: BehaviorType;
  category: string;
  description: string;
  date: string;
  reportedBy: string;
  action?: string;
}

// ---- School Structure ----
export interface SchoolClass {
  id: string;
  name: string;
  level: SchoolLevel;
  classTeacher: string;
  studentCount: number;
  room?: string;
  capacity: number;
}

// ---- Activity Log ----
export interface ActivityLogEntry {
  id: string;
  userId: string;
  userName: string;
  userRole: UserRole;
  action: string;
  module: string;
  details: string;
  timestamp: string;
  ipAddress?: string;
}

// ---- Settings ----
export interface AcademicYear {
  id: string;
  name: string;
  startDate: string;
  endDate: string;
  isCurrent: boolean;
  terms: TermInfo[];
}

export interface TermInfo {
  id: string;
  name: string;
  startDate: string;
  endDate: string;
  isCurrent: boolean;
}

export interface SchoolSettings {
  schoolName: string;
  motto: string;
  address: string;
  phone: string;
  email: string;
  region: string;
  district: string;
  currentAcademicYear: string;
  currentTerm: string;
  gradingScale: GradingScale[];
}

export interface GradingScale {
  grade: number;
  minScore: number;
  maxScore: number;
  remark: string;
}