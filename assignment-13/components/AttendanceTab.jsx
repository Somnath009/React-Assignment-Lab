import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  CalendarCheck,
  Save,
  AlertTriangle,
  CheckCircle2,
  Loader2,
  Plus,
  Lock
} from 'lucide-react';
import {
  ATTENDANCE_STATUSES,
  SEMESTERS,
  SECTIONS
} from '../data/seedData';
import {
  selectAllSubjects,
  selectFilters,
  selectClassRegisteredStudents,
  selectSessionRecordsMap,
  selectSessionSummaryCounts,
  selectAttendanceMeta
} from '../store/selectors';
import {
  setSessionDate,
  setSessionSubject,
  setSessionSemester,
  setSessionSection
} from '../store/filtersSlice';
import {
  markAttendance,
  updateAttendanceRecord,
  saveAttendanceAsync,
  clearDuplicateNotice
} from '../store/attendanceSlice';
import { addSubject } from '../store/subjectsSlice';

export default function AttendanceTab() {
  const dispatch = useDispatch();
  const subjects = useSelector(selectAllSubjects);
  const filters = useSelector(selectFilters);
  const classStudents = useSelector(selectClassRegisteredStudents);
  const recordsMap = useSelector(selectSessionRecordsMap);
  const summary = useSelector(selectSessionSummaryCounts);
  const meta = useSelector(selectAttendanceMeta);

  const [newSubjectName, setNewSubjectName] = useState('');
  const [updateMode, setUpdateMode] = useState(false);

  const handleStatusAction = (student, statusCode) => {
    const payload = {
      studentId: student.id,
      subject: filters.sessionSubject,
      semester: filters.sessionSemester,
      section: filters.sessionSection,
      date: filters.sessionDate,
      status: statusCode
    };

    if (updateMode) {
      dispatch(updateAttendanceRecord(payload));
    } else {
      // Strictly checks duplicate prevention when not in explicit Update mode
      dispatch(markAttendance(payload));
    }
  };

  const handleBulkSave = () => {
    const batch = classStudents.map((st) => ({
      studentId: st.id,
      subject: filters.sessionSubject,
      semester: filters.sessionSemester,
      section: filters.sessionSection,
      date: filters.sessionDate,
      status: recordsMap[st.id]?.status || 'P'
    }));

    // Ensure unmarked students get marked on save without erasing existing ones unless updateMode
    for (const entry of batch) {
      if (!recordsMap[entry.studentId]) {
        dispatch(markAttendance(entry));
      }
    }
    dispatch(saveAttendanceAsync(batch));
  };

  const handleAddSubject = (e) => {
    e.preventDefault();
    if (!newSubjectName.trim()) return;
    dispatch(addSubject(newSubjectName.trim()));
    dispatch(setSessionSubject(newSubjectName.trim()));
    setNewSubjectName('');
  };

  return (
    <div className="a13-tab-content">
      {/* Summary KPI Cards */}
      <section className="a13-kpi-grid" aria-label="Session attendance summary">
        <div className="a13-kpi-card">
          <span className="a13-kpi-label">Total Students</span>
          <strong className="a13-kpi-val">{summary.totalStudents}</strong>
          <small className="a13-kpi-sub">{summary.markedCount} marked today</small>
        </div>
        <div className="a13-kpi-card kpi-green">
          <span className="a13-kpi-label">Present (P)</span>
          <strong className="a13-kpi-val">{summary.present}</strong>
          <small className="a13-kpi-sub">In-class</small>
        </div>
        <div className="a13-kpi-card kpi-rose">
          <span className="a13-kpi-label">Absent (A)</span>
          <strong className="a13-kpi-val">{summary.absent}</strong>
          <small className="a13-kpi-sub">Unexcused</small>
        </div>
        <div className="a13-kpi-card kpi-amber">
          <span className="a13-kpi-label">Late (L)</span>
          <strong className="a13-kpi-val">{summary.late}</strong>
          <small className="a13-kpi-sub">Arrived late</small>
        </div>
        <div className="a13-kpi-card kpi-sky">
          <span className="a13-kpi-label">Internship (PL)</span>
          <strong className="a13-kpi-val">{summary.internship}</strong>
          <small className="a13-kpi-sub">Placed</small>
        </div>
        <div className="a13-kpi-card kpi-purple">
          <span className="a13-kpi-label">Engagement (E)</span>
          <strong className="a13-kpi-val">{summary.engagement}</strong>
          <small className="a13-kpi-sub">Official duty</small>
        </div>
      </section>

      {/* Class Session Selection */}
      <section className="a13-panel" aria-label="Attendance session selection">
        <div className="a13-panel-head">
          <h2>
            <CalendarCheck size={19} color="#38bdf8" /> Select Class &amp; Date
          </h2>

          <label className="a13-toggle-label">
            <input
              type="checkbox"
              checked={updateMode}
              onChange={(e) => {
                setUpdateMode(e.target.checked);
                dispatch(clearDuplicateNotice());
              }}
            />
            <span>Allow Updating Existing Entries</span>
          </label>
        </div>

        <div className="a13-session-grid">
          <div className="a13-field">
            <label htmlFor="a13-date" className="a13-label">Date</label>
            <input
              id="a13-date"
              type="date"
              className="a13-input"
              value={filters.sessionDate}
              onChange={(e) => dispatch(setSessionDate(e.target.value))}
            />
          </div>

          <div className="a13-field">
            <label htmlFor="a13-subject" className="a13-label">Subject</label>
            <select
              id="a13-subject"
              className="a13-select"
              value={filters.sessionSubject}
              onChange={(e) => dispatch(setSessionSubject(e.target.value))}
            >
              {subjects.map((sub) => (
                <option key={sub} value={sub}>{sub}</option>
              ))}
            </select>
          </div>

          <div className="a13-field">
            <label htmlFor="a13-sem" className="a13-label">Semester</label>
            <select
              id="a13-sem"
              className="a13-select"
              value={filters.sessionSemester}
              onChange={(e) => dispatch(setSessionSemester(e.target.value))}
            >
              {SEMESTERS.map((sem) => (
                <option key={sem} value={sem}>Semester {sem}</option>
              ))}
            </select>
          </div>

          <div className="a13-field">
            <label htmlFor="a13-sec" className="a13-label">Section</label>
            <select
              id="a13-sec"
              className="a13-select"
              value={filters.sessionSection}
              onChange={(e) => dispatch(setSessionSection(e.target.value))}
            >
              {SECTIONS.map((sec) => (
                <option key={sec} value={sec}>Section {sec}</option>
              ))}
            </select>
          </div>
        </div>

        <form onSubmit={handleAddSubject} className="a13-add-subject-row">
          <label htmlFor="a13-new-sub" className="visually-hidden">Add custom subject</label>
          <input
            id="a13-new-sub"
            type="text"
            className="a13-input"
            value={newSubjectName}
            onChange={(e) => setNewSubjectName(e.target.value)}
            placeholder="Add new subject (e.g., Distributed Systems)..."
          />
          <button type="submit" className="a13-btn-outline">
            <Plus size={15} /> Add Subject
          </button>
        </form>
      </section>

      {/* Duplicate Prevention Alert */}
      {meta.duplicateNotice && (
        <div className="a13-warn-banner" role="alert">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <Lock size={18} />
            <span>{meta.duplicateNotice}</span>
          </div>
          <button
            type="button"
            className="a13-btn-outline"
            onClick={() => {
              setUpdateMode(true);
              dispatch(clearDuplicateNotice());
            }}
          >
            Enable Update Mode
          </button>
        </div>
      )}

      {/* Save Status Feedback */}
      {meta.saveStatus === 'succeeded' && (
        <div className="a13-ok-banner" role="status">
          <CheckCircle2 size={18} />
          <span>
            Attendance records saved centrally via Redux Toolkit ({new Date(meta.lastSavedAt).toLocaleTimeString()}).
          </span>
        </div>
      )}

      {meta.saveStatus === 'failed' && (
        <div className="a13-err-banner" role="alert">
          <AlertTriangle size={18} />
          <span>{meta.saveError}</span>
        </div>
      )}

      {/* Class Roster Marking Table */}
      <section className="a13-panel" aria-label="Registered students for selected class">
        <div className="a13-panel-head">
          <div>
            <h2>
              Registered Students — Sem {filters.sessionSemester} / Sec {filters.sessionSection} ({classStudents.length})
            </h2>
            <p className="a13-muted">
              Mark each student: P (Present), A (Absent), L (Late), PL (Internship Placed), E (Official Engagement).
            </p>
          </div>

          <button
            type="button"
            className="a13-btn-primary"
            disabled={classStudents.length === 0 || meta.saveStatus === 'loading'}
            onClick={handleBulkSave}
          >
            {meta.saveStatus === 'loading' ? (
              <>
                <Loader2 size={16} className="a13-spin" /> Saving...
              </>
            ) : (
              <>
                <Save size={16} /> Save Session Attendance
              </>
            )}
          </button>
        </div>

        {classStudents.length === 0 ? (
          <div className="a13-empty-box">
            No students are registered for Semester {filters.sessionSemester}, Section {filters.sessionSection}. Add students in the Students Directory tab.
          </div>
        ) : (
          <div className="a13-table-wrap">
            <table className="a13-table">
              <thead>
                <tr>
                  <th>Student ID</th>
                  <th>Name &amp; Department</th>
                  <th>Current Status</th>
                  <th>Mark / Update Attendance</th>
                </tr>
              </thead>
              <tbody>
                {classStudents.map((student) => {
                  const rec = recordsMap[student.id];
                  const statusMeta = ATTENDANCE_STATUSES.find((s) => s.code === rec?.status);
                  return (
                    <tr key={student.id}>
                      <td className="a13-id-cell">{student.id}</td>
                      <td>
                        <div className="a13-stu-name">{student.name}</div>
                        <div className="a13-stu-sub">{student.department}</div>
                      </td>
                      <td>
                        {statusMeta ? (
                          <span
                            className="a13-status-pill"
                            style={{
                              color: statusMeta.color,
                              background: statusMeta.bg,
                              borderColor: `${statusMeta.color}55`
                            }}
                          >
                            {statusMeta.code} · {statusMeta.label}
                          </span>
                        ) : (
                          <span className="a13-unmarked-pill">Not Marked</span>
                        )}
                      </td>
                      <td>
                        <div className="a13-mark-group">
                          {ATTENDANCE_STATUSES.map((st) => {
                            const isSelected = rec?.status === st.code;
                            return (
                              <button
                                key={st.code}
                                type="button"
                                className={`a13-mark-btn ${isSelected ? 'selected' : ''}`}
                                style={
                                  isSelected
                                    ? {
                                        background: st.bg,
                                        color: st.color,
                                        borderColor: st.color
                                      }
                                    : undefined
                                }
                                onClick={() => handleStatusAction(student, st.code)}
                                title={`${st.label} (${st.code})`}
                              >
                                {st.code}
                              </button>
                            );
                          })}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
