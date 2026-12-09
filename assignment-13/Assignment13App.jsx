import React, { useState, useRef, useEffect } from 'react';
import { Provider, useSelector, useDispatch } from 'react-redux';
import { ClipboardCheck, Users, BarChart3, Activity, X, Trash2 } from 'lucide-react';
import { store } from './store/store';
import { selectAttendanceLogs, clearLogEntries } from './store/middleware';
import AttendanceTab from './components/AttendanceTab';
import StudentsTab from './components/StudentsTab';
import ReportsTab from './components/ReportsTab';
import './styles.css';

function AttendanceAppShell() {
  const dispatch = useDispatch();
  const logs = useSelector(selectAttendanceLogs);
  const [activeTab, setActiveTab] = useState('attendance'); // 'attendance' | 'students' | 'reports'
  const [isLogsOpen, setIsLogsOpen] = useState(false);
  const logsDialogRef = useRef(null);

  useEffect(() => {
    const dialog = logsDialogRef.current;
    if (!dialog) return;
    if (isLogsOpen && !dialog.open) dialog.showModal();
    else if (!isLogsOpen && dialog.open) {
      dialog.close();
      dialog.returnValue = '';
    }
  }, [isLogsOpen]);

  return (
    <div className="a13-container">
      <header className="a13-header">
        <div className="a13-header-inner">
          <div>
            <div className="a13-eyebrow">
              Assignment 13 · Redux Toolkit Student Attendance System
            </div>
            <h1 className="a13-title">CampusPulse Attendance Portal</h1>
            <p className="a13-subtitle">
              Multi-slice Redux Toolkit store with duplicate entry prevention, threshold alerts, daily/monthly reports, Recharts visualizations, and CSV export.
            </p>
          </div>

          <div className="a13-header-actions">
            <button
              type="button"
              className="a13-btn-outline"
              onClick={() => setIsLogsOpen(true)}
            >
              <Activity size={15} /> Redux Logs ({logs.length})
            </button>
          </div>
        </div>

        <nav className="a13-tabs" aria-label="Attendance workspace sections">
          <button
            type="button"
            className={`a13-tab-btn ${activeTab === 'attendance' ? 'active' : ''}`}
            onClick={() => setActiveTab('attendance')}
          >
            <ClipboardCheck size={16} /> Mark Attendance
          </button>
          <button
            type="button"
            className={`a13-tab-btn ${activeTab === 'students' ? 'active' : ''}`}
            onClick={() => setActiveTab('students')}
          >
            <Users size={16} /> Students Directory
          </button>
          <button
            type="button"
            className={`a13-tab-btn ${activeTab === 'reports' ? 'active' : ''}`}
            onClick={() => setActiveTab('reports')}
          >
            <BarChart3 size={16} /> Analytics &amp; Reports
          </button>
        </nav>
      </header>

      <main className="a13-main">
        {activeTab === 'attendance' && <AttendanceTab />}
        {activeTab === 'students' && <StudentsTab />}
        {activeTab === 'reports' && <ReportsTab />}
      </main>

      <dialog
        ref={logsDialogRef}
        className="a13-dialog"
        aria-labelledby="a13-logs-heading"
        onCancel={(e) => {
          e.preventDefault();
          setIsLogsOpen(false);
        }}
      >
        <div className="a13-dialog-head">
          <h1 id="a13-logs-heading">Redux Middleware Action Logs</h1>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button
              type="button"
              className="a13-btn-outline"
              onClick={() => dispatch(clearLogEntries())}
            >
              <Trash2 size={14} /> Clear
            </button>
            <button
              type="button"
              className="a13-icon-btn"
              aria-label="Close logs modal"
              onClick={() => setIsLogsOpen(false)}
              autoFocus
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {logs.length === 0 ? (
          <p className="a13-muted">No Redux actions logged yet.</p>
        ) : (
          <div className="a13-logs-list">
            {logs.map((entry) => (
              <div key={entry.id} className="a13-log-item">
                <span className="a13-muted">{entry.timestamp}</span>
                <code style={{ color: '#38bdf8' }}>{entry.type}</code>
              </div>
            ))}
          </div>
        )}
      </dialog>
    </div>
  );
}

export default function Assignment13App() {
  return (
    <Provider store={store}>
      <AttendanceAppShell />
    </Provider>
  );
}
