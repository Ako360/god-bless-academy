"use client";

import { Users, GraduationCap, Building2, CalendarCheck, TrendingUp, AlertCircle, Clock, Award } from "lucide-react";
import { dashboardStats, students, staff, schoolClasses, attendanceRecords, behaviorIncidents, activityLog } from "@/lib/mock-data";
import { motion } from "framer-motion";

const statCards = [
  { label: "Total Students", value: dashboardStats.totalStudents, icon: <Users className="w-6 h-6" />, color: "from-[#1D4E89] to-[#2B6CB0]", change: "+12 this term" },
  { label: "Total Staff", value: dashboardStats.totalStaff, icon: <GraduationCap className="w-6 h-6" />, color: "from-[#10B981] to-[#059669]", change: "All active" },
  { label: "Total Classes", value: dashboardStats.totalClasses, icon: <Building2 className="w-6 h-6" />, color: "from-[#F8B400] to-[#E09800]", change: "11 across 3 levels" },
  { label: "Attendance Rate", value: `${dashboardStats.attendanceRate}%`, icon: <CalendarCheck className="w-6 h-6" />, color: "from-[#8B5CF6] to-[#7C3AED]", change: "+3% from last term" },
];

const levelBreakdown = [
  { level: "KG", students: dashboardStats.kgStudents, classes: 2, color: "#EC4899", bgClass: "badge-kg" },
  { level: "Primary", students: dashboardStats.primaryStudents, classes: 6, color: "#3B82F6", bgClass: "badge-primary" },
  { level: "JHS", students: dashboardStats.jhsStudents, classes: 3, color: "#10B981", bgClass: "badge-jhs" },
];

export default function DashboardPage() {
  const recentActivity = activityLog.slice(0, 5);
  const recentIncidents = behaviorIncidents.slice(0, 3);
  const todayAttendance = attendanceRecords.filter(a => a.date === '2026-04-28');
  const presentCount = todayAttendance.filter(a => a.status === 'present').length;
  const absentCount = todayAttendance.filter(a => a.status === 'absent').length;
  const lateCount = todayAttendance.filter(a => a.status === 'late').length;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-[#1E293B] font-mono">Dashboard</h1>
        <p className="text-sm text-slate-500 mt-1 font-sans">Welcome back, Kwame. Here is your school overview.</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1, duration: 0.4, ease: "easeOut" }}
            className="clay-card p-5 group"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">{stat.label}</p>
                <p className="text-3xl font-bold text-[#1E293B] mt-1 font-mono">{stat.value}</p>
                <p className="text-xs text-slate-400 mt-1.5 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3 text-emerald-500" />
                  {stat.change}
                </p>
              </div>
              <div className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center text-white shadow-lg`}>
                {stat.icon}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Level Breakdown + Today's Attendance */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Level Breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.4 }}
          className="clay-card p-5 lg:col-span-1"
        >
          <h2 className="text-sm font-bold text-[#1E293B] font-mono mb-4">Enrollment by Level</h2>
          <div className="space-y-4">
            {levelBreakdown.map((level) => (
              <div key={level.level} className="flex items-center gap-3">
                <span className={`${level.bgClass} text-xs font-bold px-3 py-1 rounded-full min-w-[70px] text-center`}>
                  {level.level}
                </span>
                <div className="flex-1">
                  <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{ width: `${(level.students / 12) * 100}%`, background: level.color }}
                    />
                  </div>
                </div>
                <div className="text-right min-w-[80px]">
                  <span className="text-sm font-bold text-[#1E293B] font-mono">{level.students}</span>
                  <span className="text-xs text-slate-400 ml-1">({level.classes} cls)</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Today's Attendance */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.4 }}
          className="clay-card p-5 lg:col-span-2"
        >
          <h2 className="text-sm font-bold text-[#1E293B] font-mono mb-4">Today&apos;s Attendance Snapshot</h2>
          <div className="grid grid-cols-3 gap-4 mb-4">
            <div className="bg-emerald-50 rounded-2xl p-4 text-center">
              <p className="text-3xl font-bold text-emerald-700 font-mono">{presentCount}</p>
              <p className="text-xs font-medium text-emerald-600 mt-1">Present</p>
            </div>
            <div className="bg-red-50 rounded-2xl p-4 text-center">
              <p className="text-3xl font-bold text-red-700 font-mono">{absentCount}</p>
              <p className="text-xs font-medium text-red-600 mt-1">Absent</p>
            </div>
            <div className="bg-amber-50 rounded-2xl p-4 text-center">
              <p className="text-3xl font-bold text-amber-700 font-mono">{lateCount}</p>
              <p className="text-xs font-medium text-amber-600 mt-1">Late</p>
            </div>
          </div>
          <div className="space-y-2">
            {todayAttendance.slice(0, 4).map((record) => (
              <div key={record.id} className="flex items-center justify-between py-2 px-3 rounded-xl hover:bg-slate-50/80 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-600">
                    {record.studentName.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#1E293B]">{record.studentName}</p>
                    <p className="text-xs text-slate-400">{record.className}</p>
                  </div>
                </div>
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full badge-${record.status}`}>
                  {record.status.charAt(0).toUpperCase() + record.status.slice(1)}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Recent Activity + Behavior */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Recent Activity Log */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.4 }}
          className="clay-card p-5"
        >
          <h2 className="text-sm font-bold text-[#1E293B] font-mono mb-4">Recent Activity</h2>
          <div className="space-y-3">
            {recentActivity.map((log) => (
              <div key={log.id} className="flex items-start gap-3 py-2 border-b border-slate-100 last:border-0">
                <div className="w-8 h-8 rounded-full bg-[#1D4E89]/10 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-4 h-4 text-[#1D4E89]" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-[#1E293B]">
                    <span className="font-semibold">{log.userName}</span>{" "}
                    <span className="text-slate-500">{log.action.toLowerCase()}</span>{" "}
                    <span className="text-slate-600">{log.details}</span>
                  </p>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {new Date(log.timestamp).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Behavior Incidents */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.4 }}
          className="clay-card p-5"
        >
          <h2 className="text-sm font-bold text-[#1E293B] font-mono mb-4">Recent Behavior Reports</h2>
          <div className="space-y-3">
            {recentIncidents.map((incident) => (
              <div key={incident.id} className="p-3 rounded-xl bg-slate-50/60 border border-slate-100">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    {incident.type === 'positive' ? (
                      <Award className="w-4 h-4 text-emerald-500" />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-red-500" />
                    )}
                    <span className="text-sm font-semibold text-[#1E293B]">{incident.studentName}</span>
                  </div>
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                    incident.type === 'positive' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'
                  }`}>
                    {incident.category}
                  </span>
                </div>
                <p className="text-xs text-slate-500">{incident.description}</p>
                <p className="text-[11px] text-slate-400 mt-1">Reported by {incident.reportedBy} • {incident.date}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}