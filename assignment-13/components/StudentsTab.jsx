import React, { useState, useEffect, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Search, UserPlus, Pencil, Trash2, X, AlertTriangle } from 'lucide-react';
import { DEPARTMENTS, SEMESTERS, SECTIONS } from '../data/seedData';
import {
  selectFilteredStudents,
  selectFilters,
  selectStudentAttendanceStats,
  selectAttendanceMeta,
  selectStudentsStatus
} from '../store/selectors';
import {
  setStudentSearch,
  setStudentDepartment,
  setStudentSemester,
  setStudentSection
} from '../store/filtersSlice';
import {
  addStudent,
  updateStudent,
  deleteStudent,
  clearStudentError
} from '../store/studentsSlice';

const emptyForm = {
  id: '',
  name: '',
  department: DEPARTMENTS[0],
  semester: '6',
  section: 'A',
  email: ''
};

export default function StudentsTab() {
  const dispatch = useDispatch();
  const students = useSelector(selectFilteredStudents);
  const filters = useSelector(selectFilters);
  const stats = useSelector(selectStudentAttendanceStats);
  const { threshold } = useSelector(selectAttendanceMeta);
  const { error: studentError } = useSelector(selectStudentsStatus);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isModalOpen && !dialog.open) dialog.showModal();
    else if (!isModalOpen && dialog.open) {
      dialog.close();
      dialog.returnValue = '';
    }
  }, [isModalOpen]);

  const statsMap = {};
  for (const s of stats) statsMap[s.id] = s;

  const openAddModal = () => {
    dispatch(clearStudentError());
    setEditingId(null);
    setForm(emptyForm);
    setIsModalOpen(true);
  };

  const openEditModal = (student) => {
    dispatch(clearStudentError());
    setEditingId(student.id);
    setForm({ ...student });
    setIsModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      dispatch(updateStudent(form));
      setIsModalOpen(false);
    } else {
      dispatch(addStudent(form));
      setIsModalOpen(false);
    }
  };

  return (
    <div className="a13-tab-content">
      <section className="a13-panel">
        <div className="a13-panel-head">
          <div>
            <h2>Student Records ({students.length})</h2>
            <p className="a13-muted">
              Add, edit, delete, search by ID/name, and filter students by department, semester, or section.
            </p>
          </div>
          <button type="button" className="a13-btn-primary" onClick={openAddModal}>
            <UserPlus size={16} /> Add Student
          </button>
        </div>

        {studentError && (
          <div className="a13-err-banner" role="alert" style={{ marginBottom: '1rem' }}>
            <AlertTriangle size={17} /> {studentError}
          </div>
        )}

        <search className="a13-filter-bar">
          <div className="a13-search-wrap">
            <Search size={17} className="a13-search-icon" aria-hidden="true" />
            <label htmlFor="a13-stu-search" className="visually-hidden">Search students</label>
            <input
              id="a13-stu-search"
              type="search"
              className="a13-input a13-search-input"
              value={filters.studentSearch}
              onChange={(e) => dispatch(setStudentSearch(e.target.value))}
              placeholder="Search by Student ID or Name..."
            />
          </div>

          <select
            aria-label="Filter by Department"
            className="a13-select"
            value={filters.studentDepartment}
            onChange={(e) => dispatch(setStudentDepartment(e.target.value))}
          >
            <option value="All">All Departments</option>
            {DEPARTMENTS.map((d) => <option key={d} value={d}>{d}</option>)}
          </select>

          <select
            aria-label="Filter by Semester"
            className="a13-select"
            value={filters.studentSemester}
            onChange={(e) => dispatch(setStudentSemester(e.target.value))}
          >
            <option value="All">All Semesters</option>
            {SEMESTERS.map((s) => <option key={s} value={s}>Sem {s}</option>)}
          </select>

          <select
            aria-label="Filter by Section"
            className="a13-select"
            value={filters.studentSection}
            onChange={(e) => dispatch(setStudentSection(e.target.value))}
          >
            <option value="All">All Sections</option>
            {SECTIONS.map((sec) => <option key={sec} value={sec}>Sec {sec}</option>)}
          </select>
        </search>

        {students.length === 0 ? (
          <div className="a13-empty-box">No student records match your filters.</div>
        ) : (
          <div className="a13-table-wrap">
            <table className="a13-table">
              <thead>
                <tr>
                  <th>Student ID</th>
                  <th>Name &amp; Email</th>
                  <th>Department</th>
                  <th>Sem / Sec</th>
                  <th>Attendance %</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {students.map((student) => {
                  const st = statsMap[student.id];
                  const isLow = st && st.totalClasses > 0 && st.percentage < threshold;
                  return (
                    <tr key={student.id}>
                      <td className="a13-id-cell">{student.id}</td>
                      <td>
                        <div className="a13-stu-name">{student.name}</div>
                        <div className="a13-stu-sub">{student.email}</div>
                      </td>
                      <td>{student.department}</td>
                      <td>Sem {student.semester} · Sec {student.section}</td>
                      <td>
                        <span className={`a13-pct-badge ${isLow ? 'pct-low' : 'pct-ok'}`}>
                          {st?.totalClasses ? `${st.percentage}% (${st.credited}/${st.totalClasses})` : 'No classes'}
                        </span>
                      </td>
                      <td>
                        <div style={{ display: 'flex', gap: '0.45rem' }}>
                          <button
                            type="button"
                            className="a13-icon-btn"
                            aria-label={`Edit ${student.name}`}
                            onClick={() => openEditModal(student)}
                          >
                            <Pencil size={15} />
                          </button>
                          <button
                            type="button"
                            className="a13-icon-btn a13-del-btn"
                            aria-label={`Delete ${student.name}`}
                            onClick={() => dispatch(deleteStudent(student.id))}
                          >
                            <Trash2 size={15} />
                          </button>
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

      <dialog
        ref={dialogRef}
        className="a13-dialog"
        aria-labelledby="a13-stu-modal-title"
        onCancel={(e) => {
          e.preventDefault();
          setIsModalOpen(false);
        }}
      >
        <div className="a13-dialog-head">
          <h1 id="a13-stu-modal-title">{editingId ? 'Edit Student Record' : 'Add New Student'}</h1>
          <button
            type="button"
            className="a13-icon-btn"
            aria-label="Close modal"
            onClick={() => setIsModalOpen(false)}
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="a13-form">
          <div className="a13-form-row">
            <div className="a13-field">
              <label htmlFor="stu-id" className="a13-label">Student ID</label>
              <input
                id="stu-id"
                type="text"
                className="a13-input"
                value={form.id}
                onChange={(e) => setForm((p) => ({ ...p, id: e.target.value }))}
                placeholder="e.g., CS-2026-010"
                disabled={Boolean(editingId)}
                required
              />
            </div>

            <div className="a13-field">
              <label htmlFor="stu-name" className="a13-label">Full Name</label>
              <input
                id="stu-name"
                type="text"
                className="a13-input"
                value={form.name}
                onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                placeholder="Student name"
                required
              />
            </div>
          </div>

          <div className="a13-field">
            <label htmlFor="stu-email" className="a13-label">Email Address</label>
            <input
              id="stu-email"
              type="email"
              className="a13-input"
              value={form.email}
              onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
              placeholder="student@college.edu"
              required
            />
          </div>

          <div className="a13-form-row-3">
            <div className="a13-field">
              <label htmlFor="stu-dept" className="a13-label">Department</label>
              <select
                id="stu-dept"
                className="a13-select"
                value={form.department}
                onChange={(e) => setForm((p) => ({ ...p, department: e.target.value }))}
              >
                {DEPARTMENTS.map((d) => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>

            <div className="a13-field">
              <label htmlFor="stu-sem" className="a13-label">Semester</label>
              <select
                id="stu-sem"
                className="a13-select"
                value={form.semester}
                onChange={(e) => setForm((p) => ({ ...p, semester: e.target.value }))}
              >
                {SEMESTERS.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>

            <div className="a13-field">
              <label htmlFor="stu-sec" className="a13-label">Section</label>
              <select
                id="stu-sec"
                className="a13-select"
                value={form.section}
                onChange={(e) => setForm((p) => ({ ...p, section: e.target.value }))}
              >
                {SECTIONS.map((sec) => <option key={sec} value={sec}>{sec}</option>)}
              </select>
            </div>
          </div>

          <div className="a13-dialog-actions">
            <button type="button" className="a13-btn-outline" onClick={() => setIsModalOpen(false)}>
              Cancel
            </button>
            <button type="submit" className="a13-btn-primary">
              {editingId ? 'Save Changes' : 'Add Student'}
            </button>
          </div>
        </form>
      </dialog>
    </div>
  );
}
