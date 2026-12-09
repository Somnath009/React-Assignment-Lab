import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useLocation } from 'react-router-dom';
import { LogIn, Sparkles, AlertCircle, Loader2 } from 'lucide-react';
import { loginUser, selectAuth, clearAuthError } from '../store/authSlice';

export default function LoginPage({ basePath }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { user, status, error } = useSelector(selectAuth);

  const [name, setName] = useState('Somnath Paul');
  const [email, setEmail] = useState('somnath@reduxmart.dev');
  const [password, setPassword] = useState('redux123');

  const prefix = basePath || '';
  const redirectTo = location.state?.from || `${prefix}/shop`;

  useEffect(() => {
    if (user) {
      navigate(redirectTo, { replace: true });
    }
  }, [user, navigate, redirectTo]);

  useEffect(() => {
    return () => {
      dispatch(clearAuthError());
    };
  }, [dispatch]);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(loginUser({ name, email, password }));
  };

  return (
    <div className="a12-auth-wrap">
      <div className="a12-auth-card">
        <div className="a12-eyebrow">
          <Sparkles size={14} /> Simulated Redux Auth Session
        </div>
        <h1 className="a12-auth-title">Sign In to ReduxMart</h1>
        <p className="a12-auth-sub">
          Authenticate via <code>loginUser</code> async thunk to access protected Checkout and Order History routes.
        </p>

        {error && (
          <div className="a12-auth-err" role="alert">
            <AlertCircle size={16} /> {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="a12-form">
          <div className="a12-field">
            <label htmlFor="a12-name" className="a12-label">Full Name</label>
            <input
              id="a12-name"
              type="text"
              className="a12-input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="a12-field">
            <label htmlFor="a12-email" className="a12-label">Email Address</label>
            <input
              id="a12-email"
              type="email"
              className="a12-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="a12-field">
            <label htmlFor="a12-pass" className="a12-label">Password</label>
            <input
              id="a12-pass"
              type="password"
              className="a12-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="a12-btn-primary a12-btn-full"
            disabled={status === 'loading'}
          >
            {status === 'loading' ? (
              <>
                <Loader2 size={16} className="a12-spin" /> Authenticating...
              </>
            ) : (
              <>
                <LogIn size={16} /> Sign In
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
