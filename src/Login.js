import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { loginStart, loginSuccess, loginFailure } from './store/slices/authSlice';
import './Login.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useDispatch();
  
  // Get the loading and error state from Redux
  const { isLoading, error } = useSelector((state) => state.auth);

  const handleLogin = (e) => {
    e.preventDefault();
    dispatch(loginStart());

    // Simulate a network delay for the login process
    setTimeout(() => {
      let userData = null;
      
      // Check credentials for Admin, Editor, and Viewer
      if (email === 'admin@example.com' && password === 'password123') {
        userData = { id: 1, name: 'Super Admin', email, role: 'Admin' };
      } else if (email === 'editor@example.com' && password === 'password123') {
        userData = { id: 2, name: 'Content Editor', email, role: 'Editor' };
      } else if (email === 'viewer@example.com' && password === 'password123') {
        userData = { id: 3, name: 'Guest Viewer', email, role: 'Viewer' };
      }

      if (userData) {
        // Generate a simple mock token
        const mockToken = `mock-jwt-token-${userData.id}-${Date.now()}`;
        dispatch(loginSuccess({ user: userData, token: mockToken }));
      } else {
        dispatch(loginFailure('Invalid credentials! Try admin@example.com, editor@example.com, or viewer@example.com with password123'));
      }
    }, 1000);
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1>🔐 Secure Login</h1>
        <p className="subtitle">Please sign in to access the Post Composer</p>
        
        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label>Email Address</label>
            <input 
              type="email" 
              placeholder="admin@example.com" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required 
            />
          </div>
          
          <div className="form-group">
            <label>Password</label>
            <input 
              type="password" 
              placeholder="••••••••" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required 
            />
          </div>

          {error && <div className="login-error">❌ {error}</div>}

          <button type="submit" className="login-btn" disabled={isLoading}>
            {isLoading ? 'Verifying...' : 'Login'}
          </button>
        </form>
        
        <div className="login-footer">
          <p>Demo: admin@example.com / password123</p>
        </div>
      </div>
    </div>
  );
};

export default Login;
