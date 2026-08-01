import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  loginStart,
  loginSuccess,
  loginFailure,
} from './store/slices/authSlice';

import './Login.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const dispatch = useDispatch();

  const { isLoading, error } = useSelector((state) => state.auth);

  const handleLogin = (e) => {
    e.preventDefault();

    dispatch(loginStart());

    setTimeout(() => {
      let userData = null;

      if (
        email === 'admin@example.com' &&
        password === 'password123'
      ) {
        userData = {
          id: 1,
          name: 'Super Admin',
          email,
          role: 'Admin',
        };
      } else if (
        email === 'editor@example.com' &&
        password === 'password123'
      ) {
        userData = {
          id: 2,
          name: 'Content Editor',
          email,
          role: 'Editor',
        };
      } else if (
        email === 'viewer@example.com' &&
        password === 'password123'
      ) {
        userData = {
          id: 3,
          name: 'Guest Viewer',
          email,
          role: 'Viewer',
        };
      }

      if (userData) {
        const mockToken = `mock-jwt-token-${userData.id}-${Date.now()}`;

        dispatch(
          loginSuccess({
            user: userData,
            token: mockToken,
          })
        );
      } else {
        dispatch(
          loginFailure(
            'Invalid credentials. Please use one of the demo accounts below.'
          )
        );
      }
    }, 1000);
  };

  return (
    <div className="login-container">

      {/* Decorative Background */}
      <div className="bg-orb orb-1"></div>
      <div className="bg-orb orb-2"></div>
      <div className="bg-grid"></div>

      <div className="login-layout">

        {/* LEFT SIDE */}

        <section className="login-hero">

          <div className="brand-pill">
            ✨ Premium Dashboard
          </div>

          <h1>
            Manage your social media
            <span> beautifully.</span>
          </h1>

          <p className="hero-text">
            Schedule posts, manage content,
            collaborate with your team and monitor
            performance through one elegant dashboard.
          </p>

          <div className="feature-list">

            <div className="feature-item">
              <span>✓</span>
              Smart Calendar Scheduling
            </div>

            <div className="feature-item">
              <span>✓</span>
              Analytics & Insights
            </div>

            <div className="feature-item">
              <span>✓</span>
              Team Collaboration
            </div>

            <div className="feature-item">
              <span>✓</span>
              Secure Authentication
            </div>

          </div>

        </section>

        {/* RIGHT SIDE */}

        <section className="login-panel">

          <div className="login-card">

            <div className="card-badge">
              Welcome Back
            </div>

            <h2>Sign in</h2>

            <p className="subtitle">
              Enter your credentials to continue.
            </p>

            <form onSubmit={handleLogin}>

              <div className="form-group">

                <label>Email Address</label>

                <input
                  type="email"
                  placeholder="admin@example.com"
                  value={email}
                  onChange={(e) =>
                    setEmail(e.target.value)
                  }
                  required
                />

              </div>

              <div className="form-group">

                <label>Password</label>

                <input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) =>
                    setPassword(e.target.value)
                  }
                  required
                />

              </div>

              {error && (
                <div className="login-error">
                  {error}
                </div>
              )}

              <button
                className="login-btn"
                disabled={isLoading}
              >
                {isLoading
                  ? 'Signing In...'
                  : 'Sign In'}
              </button>

            </form>

            <div className="demo-box">

              <h4>Demo Accounts</h4>

              <div className="demo-item">
                <strong>Admin</strong>
                <span>
                  admin@example.com
                </span>
              </div>

              <div className="demo-item">
                <strong>Editor</strong>
                <span>
                  editor@example.com
                </span>
              </div>

              <div className="demo-item">
                <strong>Viewer</strong>
                <span>
                  viewer@example.com
                </span>
              </div>

              <p>Password: password123</p>

            </div>

          </div>

        </section>

      </div>

    </div>
  );
};

export default Login;