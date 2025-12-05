import React, { use, useEffect } from "react";
import { useState } from "react";
import { signIn } from 'aws-amplify/auth';
import { signOut } from 'aws-amplify/auth';
import { getCurrentUser } from 'aws-amplify/auth';


const Login = ({ setCurrentPage }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    const checkUser = async () => {
        try {
            const user = await getCurrentUser();
            const userEmail = user.attributes.email;
            setEmail(userEmail);
            console.log('Current user email:', userEmail);
        } catch (error) {
            console.log('Error fetching current user:', error);
        }
    }
    checkUser();
  }, []);

  const handleSignOut = async () => {
    try {
      await signOut();
      console.log('Sign out successful');
      alert(`You have been signed out successfully! `);
      setCurrentPage('Login');
    } catch (error) {
      console.log('Error signing out:', error);
      alert('Error signing out: ' + error.message);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const result = await signIn({
        username: email,
        password: password
      });
      console.log('Login successful:', result);
      setCurrentPage("LogDream");
      alert(`Login successful! Welcome back, ${email}`);

    } catch (error) {
      console.log('Error logging in:', error);
      alert('Error logging in: ' + error.message);
    }
  };

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
    
      alignItems: 'flex-start',
      minHeight: '60px',
      padding: '40px 20px 20px 20px',
      marginTop: '50px',
      marginRight: '20px'
    }}>
      <div style={{
        background: 'rgba(255, 255, 255, 0.1)',
        backdropFilter: 'blur(20px)',
        borderRadius: '20px',
        padding: '40px',
        boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3)',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        width: '100%',
        maxWidth: '900px'
      }}>
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <h2 style={{
            color: 'white',
            fontSize: '2.5rem',
            fontWeight: '600',
            margin: '0',
            background: 'linear-gradient(135deg, #0ea5e9, #06b6d4)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>
            Welcome Back
          </h2>
          <p style={{
            color: 'rgba(255, 255, 255, 0.8)',
            fontSize: '1.1rem',
            margin: '10px 0 0 0'
          }}>
            Sign in to continue your dream journey
          </p>
        </div>

        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ position: 'relative' }}>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={{
                width: '100%',
                padding: '15px 20px',
                borderRadius: '12px',
                border: '2px solid rgba(255, 255, 255, 0.2)',
                background: 'rgba(255, 255, 255, 0.05)',
                color: 'white',
                fontSize: '16px',
                outline: 'none',
                transition: 'all 0.3s ease',
                boxSizing: 'border-box'
              }}
              onFocus={(e) => {
                e.target.style.border = '2px solid #0ea5e9';
                e.target.style.background = 'rgba(255, 255, 255, 0.1)';
              }}
              onBlur={(e) => {
                e.target.style.border = '2px solid rgba(255, 255, 255, 0.2)';
                e.target.style.background = 'rgba(255, 255, 255, 0.05)';
              }}
            />
          </div>
          
          <div style={{ position: 'relative' }}>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={{
                width: '100%',
                padding: '15px 20px',
                borderRadius: '12px',
                border: '2px solid rgba(255, 255, 255, 0.2)',
                background: 'rgba(255, 255, 255, 0.05)',
                color: 'white',
                fontSize: '16px',
                outline: 'none',
                transition: 'all 0.3s ease',
                boxSizing: 'border-box'
              }}
              onFocus={(e) => {
                e.target.style.border = '2px solid #0ea5e9';
                e.target.style.background = 'rgba(255, 255, 255, 0.1)';
              }}
              onBlur={(e) => {
                e.target.style.border = '2px solid rgba(255, 255, 255, 0.2)';
                e.target.style.background = 'rgba(255, 255, 255, 0.05)';
              }}
            />
          </div>
          
          <button 
            type="submit"
            style={{
              width: '100%',
              padding: '15px',
              borderRadius: '12px',
              border: 'none',
              background: 'linear-gradient(135deg, #0ea5e9 0%, #06b6d4 100%)',
              color: 'white',
              fontSize: '18px',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: '0 8px 20px rgba(14, 165, 233, 0.4)',
              marginTop: '10px'
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-2px)';
              e.target.style.boxShadow = '0 12px 25px rgba(14, 165, 233, 0.5)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = '0 8px 20px rgba(14, 165, 233, 0.4)';
            }}
          >
            Sign In
          </button>
          <button onClick={handleSignOut}>Sign Out</button>
        </form>
        
        <div style={{
          textAlign: 'center',
          marginTop: '30px',
          paddingTop: '20px',
          borderTop: '1px solid rgba(255, 255, 255, 0.1)'
        }}>
          <p style={{
            color: 'rgba(255, 255, 255, 0.6)',
            fontSize: '14px',
            margin: '0'
          }}>
            Don't have an account? 
            <span style={{
              color: '#0ea5e9',
              cursor: 'pointer',
              marginLeft: '5px',
              textDecoration: 'underline'
            }} onClick={() => setCurrentPage('SignUp')}>
              Sign Up
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
