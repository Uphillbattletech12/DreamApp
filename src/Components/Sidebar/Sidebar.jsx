import React from 'react';
import './Sidebar.css';
import LogDream from '../LogDream/LogDream';
import { signOut } from 'aws-amplify/auth';


const Sidebar = ({ setCurrentPage }) => {

   

const handleSignOut = async () => {
    try {
        await signOut();
        console.log('Sign out successful');
        alert('You have been signed out successfully!');
        setCurrentPage('Login');
    } catch (error) {
        console.log('Error signing out:', error);
        alert('Error signing out: ' + error.message);
    }
}

  return (
    <div className="sidebar">
      <h2>Dream App</h2>
      
      <button className="logdreambutton" onClick={() => setCurrentPage('LogDream')}>
        Log Your Dream
      </button>
      
      <button 
        className="logdreambutton" 
        onClick={handleSignOut}
        style={{ 
          marginTop: '900px',
          background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
          boxShadow: '0 4px 12px rgba(239, 68, 68, 0.3)',
          
        }}
      >
        Sign Out
      </button>
    </div>
  );
};

export default Sidebar;
