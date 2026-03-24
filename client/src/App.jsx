import React, { useState } from 'react';
import './App.css';

function App() {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    email: ''
  });
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    if (message) setMessage('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.username || !formData.password) {
      setMessage('Please fill in all fields');
      setMessageType('error');
      return;
    }
    
    if (!isLogin && !formData.email) {
      setMessage('Please provide an email address');
      setMessageType('error');
      return;
    }
    
    setIsLoading(true);
    setMessage('');
    
    const endpoint = isLogin ? 'http://localhost:5000/api/login' : 'http://localhost:5000/api/register';
    
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      
      const data = await response.json();
      
      if (response.ok) {
        if (isLogin) {
          setUser(data.user);
          setMessage(`Welcome back, ${data.user.username}!`);
          setMessageType('success');
          setTimeout(() => setMessage(''), 3000);
        } else {
          setMessage('Registration successful! Please login.');
          setMessageType('success');
          setIsLogin(true);
          setFormData({ username: '', password: '', email: '' });
          setTimeout(() => setMessage(''), 3000);
        }
      } else {
        setMessage(data.error || 'An error occurred');
        setMessageType('error');
      }
    } catch (error) {
      setMessage('Error connecting to server. Please make sure the backend is running.');
      setMessageType('error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    setUser(null);
    setMessage('');
    setMessageType('');
    setFormData({ username: '', password: '', email: '' });
  };

  const switchMode = () => {
    setIsLogin(!isLogin);
    setMessage('');
    setMessageType('');
    setFormData({ username: '', password: '', email: '' });
  };

  if (user) {
    return (
      <div className="App">
        <div className="container">
          <h1>Welcome back, {user.username}</h1>
          <div className="user-info">
            <div className="info-row">
              <span className="info-label">Email</span>
              <span className="info-value">{user.email}</span>
            </div>
            <div className="info-row">
              <span className="info-label">Member since</span>
              <span className="info-value">{new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
            </div>
          </div>
          <button onClick={handleLogout} className="logout-btn">
            Sign Out
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="App">
      <div className="container">
        <h1>{isLogin ? 'Sign in to your account' : 'Create an account'}</h1>
        <p className="subtitle">
          {isLogin 
            ? 'Enter your credentials to access your account' 
            : 'Fill in the details below to get started'}
        </p>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <input
              type="text"
              name="username"
              placeholder="Username"
              value={formData.username}
              onChange={handleChange}
              required
              autoComplete="username"
            />
          </div>
          
          <div className="form-group">
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              required
              autoComplete={isLogin ? "current-password" : "new-password"}
            />
          </div>
          
          {!isLogin && (
            <div className="form-group">
              <input
                type="email"
                name="email"
                placeholder="Email address"
                value={formData.email}
                onChange={handleChange}
                required
                autoComplete="email"
              />
            </div>
          )}
          
          <button 
            type="submit" 
            className={`submit-btn ${isLoading ? 'loading' : ''}`}
            disabled={isLoading}
          >
            {isLoading 
              ? 'Please wait...' 
              : isLogin 
                ? 'Sign In' 
                : 'Register'
            }
          </button>
        </form>
        
        <div className="divider">
          <span>or</span>
        </div>
        
        <button onClick={switchMode} className="toggle-btn">
          {isLogin 
            ? "Don't have an account? Create one" 
            : "Already have an account? Sign in"}
        </button>
        
        {message && (
          <div className={`message ${messageType}`}>
            {message}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;