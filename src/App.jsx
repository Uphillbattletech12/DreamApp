import { use, useEffect, useState } from 'react'


import './index.css'
import './App.css'

import SignUp from './Components/SignUp/SignUp.jsx';
import Login from './Components/Login/Login.jsx';
import ConfirmSignUp from './Components/ConfirmSignUp/ConfirmSignUp.jsx';

import Sidebar from './Components/Sidebar/Sidebar';
import LogDream from './Components/LogDream/LogDream.jsx';
import { getCurrentUser } from 'aws-amplify/auth';


function App() {
  const [currentPage, setCurrentPage] = useState('SignUp');
 


const renderCurrentPage = () => {
    switch (currentPage) {
      case 'SignUp':
        return <SignUp setCurrentPage={setCurrentPage} />;
      case 'Login':
        return <Login setCurrentPage={setCurrentPage} />;
      case 'ConfirmSignUp':
        return <ConfirmSignUp setCurrentPage={setCurrentPage} userEmail={localStorage.getItem('signupEmail')} />;
      case 'LogDream':
        return (
          <div>
            <Sidebar setCurrentPage={setCurrentPage} />
            <div style={{ marginLeft: '270px', padding: '20px' }}>
              <LogDream setCurrentPage={setCurrentPage} />
            </div>
          </div>
        );
      case 'Sidebar':
        return <Sidebar setCurrentPage={setCurrentPage} />;
      case 'Home':

        return (
          <div style={{ padding: '40px', color: 'white', textAlign: 'center' }}>
            <h2>Welcome to Dream App</h2>
            <p>You are successfully logged in!</p>
            
          </div>
        );
      default:
        return <SignUp setCurrentPage={setCurrentPage} />;
    }
  };

    return (
    <div className='App'>
      {renderCurrentPage()}
    </div>
  )
}

export default App
