import React, { useEffect, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { X, Trash2, Activity } from 'lucide-react';
import { selectActionLogs, clearActionLogs } from '../store/analyticsMiddleware';

export default function MiddlewareInspectorModal({ isOpen, onClose }) {
  const dialogRef = useRef(null);
  const dispatch = useDispatch();
  const logs = useSelector(selectActionLogs);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) dialog.showModal();
    else if (!isOpen && dialog.open) {
      dialog.close();
      dialog.returnValue = '';
    }
  }, [isOpen]);

  return (
    <dialog
      ref={dialogRef}
      className="a12-dialog"
      aria-labelledby="a12-logs-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
    >
      <div className="a12-dialog-head">
        <h1 id="a12-logs-title" className="a12-logs-heading">
          <Activity size={18} color="#38bdf8" /> Custom Middleware Action Inspector
        </h1>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button
            type="button"
            className="a12-btn-outline"
            onClick={() => dispatch(clearActionLogs())}
          >
            <Trash2 size={14} /> Clear
          </button>
          <button
            type="button"
            className="a12-close-btn"
            onClick={onClose}
            aria-label="Close middleware inspector"
            autoFocus
          >
            <X size={20} />
          </button>
        </div>
      </div>

      {logs.length === 0 ? (
        <p className="a12-logs-empty">No Redux actions captured yet.</p>
      ) : (
        <div className="a12-logs-list">
          {logs.map((entry) => (
            <div key={entry.id} className="a12-log-row">
              <span className="a12-log-time">{entry.timestamp}</span>
              <code className="a12-log-type">{entry.type}</code>
              <span className="a12-log-summary">{entry.summary}</span>
            </div>
          ))}
        </div>
      )}
    </dialog>
  );
}
