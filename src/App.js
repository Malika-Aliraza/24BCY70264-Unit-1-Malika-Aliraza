import React from 'react';
import { useSelector } from 'react-redux';
import PostComposer from './PostComposer';
import Login from './Login';
import './App.css';

function App() {
  // Get authentication state from Redux
  const { isAuthenticated } = useSelector((state) => state.auth);

  return (
    <div className="App">
      {/* 
        Conditional Rendering:
        If authenticated -> Show the Post Composer
        If not authenticated -> Show the Login Screen
      */}
      {isAuthenticated ? (
        <PostComposer />
      ) : (
        <Login />
      )}
    </div>
  );
}

export default App;
