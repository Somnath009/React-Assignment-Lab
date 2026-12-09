import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts';
import { Download, AlertTriangle, BarChart3, RotateCcw } from 'lucide-react';
import {
  ATTENDANCE_STATUSES,
  SEMESTERS,
  exportAttendanceReportCsv
} from '../data/seedData';
import {
  selectAllStudents,
  selectAllSubjects,
  selectFilters,
  selectAttendanceMeta,
  selectStudentAttendanceStats,
  selectBelowThresholdStudents,
  selectFilteredReportRecords,
  selectSummaryBySubject,
  selectSummaryByDateOrMonth
} from '../store/selectors';
import {
  setReportStudentId,
  setReportSubject,
  setReportSemester,
  setReportStartDate,
  setReportEndDate,
  setReportMode,
  resetReportFilters
} from '../store/filtersSlice';
import { setThreshold } from '../store/attendanceSlice';

const tooltipStyle = {
  backgroundColor: '#0f172a',
  border: '1px solid rgba(255,255,255,0.14)',
  borderRadius: '10px',
  color: '#f8fafc',
  fontSize: '0.84rem'
};

export default function ReportsTab() {
  const dispatch = useDispatch();
  const students = useSelector(selectAllStudents);
  const subjects = useSelector(selectAllSubjects);
  const filters = useSelector(selectFilters);
  const { threshold } = useSelector(selectAttendanceMeta);
  const studentStats = useSelector(selectStudentAttendanceStats);
  const belowThreshold = useSelector(selectBelowThresholdStudents);
  const reportRecords = useSelector(selectFilteredReportRecords);
  const subjectSummaries = useSelector(selectSummaryBySubject);
  const periodSummaries = useSelector(selectSummaryByDateOrMonth);

  const studentChartData = studentStats
    .filter((s) => s.totalClasses > 0)
    .map((s) => ({
      name: s.name.split(' ')[0],
      fullName: s.name,
      percentage: s.percentage
    }));

  const statusCounts = ATTENDANCE_STATUSES.map((st) => ({
    name: `${st.label} (${st.code})`,
    color: st.color,
    value: reportRecords.filter((r) => r.status === st.code).length
  })).filter((d) => d.value > 0);

  return (
    <div className="a13-tab-content">
      {/* Configurable Low-Attendance Threshold Alert */}
      <section className="a13-panel" aria-label="Attendance threshold monitoring">
        <div className="a13-panel-head">
          <div>
            <h2>
              <AlertTriangle size={19} color="#fbbf24" /> Low-Attendance Threshold Monitor
            </h2>
            <p className="a13-muted">
              Students whose attendance falls below <strong>{threshold}%</strong> are flagged automatically.
            </p>
          </div>

          <div className="a13-threshold-box">
            <label htmlFor="a13-threshold" className="a13-label">
              Threshold: <strong>{threshold}%</strong>
            </label>
            <input
              id="a13-threshold"
              type="range"
              min={10}
              max={95}
              step={5}
              value={threshold}
              onChange={(e) => dispatch(setThreshold(e.target.value))}
            />
          </div>
        </div>

        {belowThreshold.length === 0 ? (
          <div className="a13-ok-banner">
            All active students meet or exceed the {threshold}% attendance threshold.
          </div>
        ) : (
          <div className="a13-risk-grid">
            {belowThreshold.map((stu) => (
              <div key={stu.id} className="a13-risk-card">
                <div>
                  <strong>{stu.name}</strong>
                  <div className="a13-stu-sub">{stu.id} · Sem {stu.semester} / Sec {stu.section}</div>
                </div>
                <span className="a13-pct-badge pct-low">{stu.percentage}%</span>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Report Filters & CSV Export */}
      <section className="a13-panel" aria-label="Report filters">
        <div className="a13-panel-head">
          <h2>
            <BarChart3 size={19} color="#38bdf8" /> Daily &amp; Monthly Attendance Reports
          </h2>
          <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
            <button
              type="button"
              className="a13-btn-outline"
              onClick={() => dispatch(resetReportFilters())}
            >
              <RotateCcw size={14} /> Reset
            </button>
            <button
              type="button"
              className="a13-btn-export"
              disabled={reportRecords.length === 0}
              onClick={() =>
                exportAttendanceReportCsv(
                  reportRecords,
                  `attendance-${filters.reportMode}-report.csv`
                )
              }
            >
              <Download size={15} /> Export CSV ({reportRecords.length})
            </button>
          </div>
        </div>

        <div className="a13-report-filters">
          <div className="a13-field">
            <label htmlFor="rep-mode" className="a13-label">Report Granularity</label>
            <select
              id="rep-mode"
              className="a13-select"
              value={filters.reportMode}
              onChange={(e) => dispatch(setReportMode(e.target.value))}
            >
              <option value="daily">Daily Report</option>
              <option value="monthly">Monthly Report</option>
            </select>
          </div>

          <div className="a13-field">
            <label htmlFor="rep-student" className="a13-label">Student</label>
            <select
              id="rep-student"
              className="a13-select"
              value={filters.reportStudentId}
              onChange={(e) => dispatch(setReportStudentId(e.target.value))}
            >
              <option value="All">All Students</option>
              {students.map((s) => (
                <option key={s.id} value={s.id}>{s.name} ({s.id})</option>
              ))}
            </select>
          </div>

          <div className="a13-field">
            <label htmlFor="rep-subject" className="a13-label">Subject</label>
            <select
              id="rep-subject"
              className="a13-select"
              value={filters.reportSubject}
              onChange={(e) => dispatch(setReportSubject(e.target.value))}
            >
              <option value="All">All Subjects</option>
              {subjects.map((sub) => <option key={sub} value={sub}>{sub}</option>)}
            </select>
          </div>

          <div className="a13-field">
            <label htmlFor="rep-sem" className="a13-label">Semester</label>
            <select
              id="rep-sem"
              className="a13-select"
              value={filters.reportSemester}
              onChange={(e) => dispatch(setReportSemester(e.target.value))}
            >
              <option value="All">All Semesters</option>
              {SEMESTERS.map((s) => <option key={s} value={s}>Sem {s}</option>)}
            </select>
          </div>

          <div className="a13-field">
            <label htmlFor="rep-start" className="a13-label">From Date</label>
            <input
              id="rep-start"
              type="date"
              className="a13-input"
              value={filters.reportStartDate}
              onChange={(e) => dispatch(setReportStartDate(e.target.value))}
            />
          </div>

          <div className="a13-field">
            <label htmlFor="rep-end" className="a13-label">To Date</label>
            <input
              id="rep-end"
              type="date"
              className="a13-input"
              value={filters.reportEndDate}
              onChange={(e) => dispatch(setReportEndDate(e.target.value))}
            />
          </div>
        </div>
      </section>

      {/* Charts */}
      <section className="a13-charts-grid" aria-label="Attendance charts">
        <article className="a13-panel">
          <h3 className="a13-chart-title">Student Attendance Percentages (%)</h3>
          <div style={{ width: '100%', height: 270 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={studentChartData} margin={{ top: 10, right: 16, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} />
                <YAxis domain={[0, 100]} stroke="#94a3b8" fontSize={12} tickFormatter={(v) => `${v}%`} />
                <Tooltip
                  contentStyle={tooltipStyle}
                  formatter={(v) => [`${v}%`, 'Attendance']}
                />
                <ReferenceLine
                  y={threshold}
                  stroke="#fbbf24"
                  strokeDasharray="4 4"
                  label={{ value: `${threshold}% Min`, fill: '#fbbf24', fontSize: 11 }}
                />
                <Bar dataKey="percentage" radius={[6, 6, 0, 0]}>
                  {studentChartData.map((entry) => (
                    <Cell
                      key={entry.fullName}
                      fill={entry.percentage < threshold ? '#f43f5e' : '#38bdf8'}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </article>

        <article className="a13-panel">
          <h3 className="a13-chart-title">Status Breakdown (Filtered Records)</h3>
          {statusCounts.length === 0 ? (
            <div className="a13-empty-box">No records match the current report filters.</div>
          ) : (
            <div style={{ width: '100%', height: 270 }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={statusCounts}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={52}
                    outerRadius={88}
                    paddingAngle={3}
                  >
                    {statusCounts.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={tooltipStyle} itemStyle={{ color: '#f8fafc' }} />
                  <Legend wrapperStyle={{ fontSize: '0.78rem' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}
        </article>
      </section>

      {/* Summaries by Subject and Date/Month */}
      <section className="a13-charts-grid">
        <article className="a13-panel">
          <h3 className="a13-chart-title">Summary by Subject</h3>
          <div className="a13-table-wrap">
            <table className="a13-table">
              <thead>
                <tr>
                  <th>Subject</th>
                  <th>Entries</th>
                  <th>Attended</th>
                  <th>Absent</th>
                  <th>Rate</th>
                </tr>
              </thead>
              <tbody>
                {subjectSummaries.map((item) => (
                  <tr key={item.subject}>
                    <td>{item.subject}</td>
                    <td>{item.total}</td>
                    <td>{item.credited}</td>
                    <td>{item.absent}</td>
                    <td>
                      <span className={`a13-pct-badge ${item.percentage < threshold ? 'pct-low' : 'pct-ok'}`}>
                        {item.percentage}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </article>

        <article className="a13-panel">
          <h3 className="a13-chart-title">
            {filters.reportMode === 'monthly' ? 'Monthly Summary' : 'Daily Summary'}
          </h3>
          <div className="a13-table-wrap">
            <table className="a13-table">
              <thead>
                <tr>
                  <th>{filters.reportMode === 'monthly' ? 'Month' : 'Date'}</th>
                  <th>Total</th>
                  <th>P</th>
                  <th>A</th>
                  <th>L</th>
                  <th>PL / E</th>
                  <th>Rate</th>
                </tr>
              </thead>
              <tbody>
                {periodSummaries.map((row) => (
                  <tr key={row.period}>
                    <td className="a13-id-cell">{row.period}</td>
                    <td>{row.total}</td>
                    <td>{row.present}</td>
                    <td>{row.absent}</td>
                    <td>{row.late}</td>
                    <td>{row.internship + row.engagement}</td>
                    <td>
                      <span className={`a13-pct-badge ${row.percentage < threshold ? 'pct-low' : 'pct-ok'}`}>
                        {row.percentage}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </article>
      </section>
    </div>
  );
}
