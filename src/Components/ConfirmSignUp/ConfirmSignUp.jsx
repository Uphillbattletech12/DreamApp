import React, { useState } from 'react';
import { confirmSignUp, resendSignUpCode } from 'aws-amplify/auth';

const ConfirmSignUp = ({ setCurrentPage, userEmail }) => {
  const [confirmationCode, setConfirmationCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleConfirmSignUp = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      const { isSignUpComplete } = await confirmSignUp({
        username: userEmail,
        confirmationCode: confirmationCode
      });
      
      if (isSignUpComplete) {
        alert('Account confirmed successfully! You can now login.');
        setCurrentPage('Login');
      }
    } catch (error) {
      console.log('Error confirming signup:', error);
      alert('Error confirming signup: ' + error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendCode = async () => {
    try {
      await resendSignUpCode({ username: userEmail });
      alert('Verification code resent to your email!');
    } catch (error) {
      console.log('Error resending code:', error);
      alert('Error resending code: ' + error.message);
    }
  };

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'flex-start',
      minHeight: '60vh',
      padding: '40px 20px 20px 20px'
    }}>
      <div style={{
        background: 'rgba(255, 255, 255, 0.1)',
        backdropFilter: 'blur(20px)',
        borderRadius: '20px',
        padding: '40px',
        boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3)',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        width: '100%',
        maxWidth: '500px'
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
            Verify Your Email
          </h2>
          <p style={{
            color: 'rgba(255, 255, 255, 0.8)',
            fontSize: '1.1rem',
            margin: '10px 0 0 0'
          }}>
            Enter the verification code sent to {userEmail}
          </p>
        </div>
        
        <form onSubmit={handleConfirmSignUp} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ position: 'relative' }}>
            <input
              type="text"
              placeholder="Enter verification code"
              value={confirmationCode}
              onChange={(e) => setConfirmationCode(e.target.value)}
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
                boxSizing: 'border-box',
                textAlign: 'center',
                letterSpacing: '2px'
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
            disabled={isLoading}
            style={{
              width: '100%',
              padding: '15px',
              borderRadius: '12px',
              border: 'none',
              background: isLoading ? 'rgba(14, 165, 233, 0.5)' : 'linear-gradient(135deg, #0ea5e9 0%, #06b6d4 100%)',
              color: 'white',
              fontSize: '18px',
              fontWeight: '600',
              cursor: isLoading ? 'not-allowed' : 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: '0 8px 20px rgba(14, 165, 233, 0.4)',
              marginTop: '10px'
            }}
            onMouseEnter={(e) => {
              if (!isLoading) {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 12px 25px rgba(14, 165, 233, 0.5)';
              }
            }}
            onMouseLeave={(e) => {
              if (!isLoading) {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 8px 20px rgba(14, 165, 233, 0.4)';
              }
            }}
          >
            {isLoading ? 'Verifying...' : 'Verify Account'}
          </button>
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
            margin: '0 0 15px 0'
          }}>
            Didn't receive the code?
          </p>
          <button
            onClick={handleResendCode}
            style={{
              background: 'none',
              border: 'none',
              color: '#0ea5e9',
              cursor: 'pointer',
              fontSize: '14px',
              textDecoration: 'underline',
              marginRight: '20px'
            }}
          >
            Resend Code
          </button>
          <span
            onClick={() => setCurrentPage('Login')}
            style={{
              color: '#0ea5e9',
              cursor: 'pointer',
              fontSize: '14px',
              textDecoration: 'underline'
            }}
          >
            Back to Login
          </span>
        </div>
      </div>
    </div>
  );
};

export default ConfirmSignUp;
