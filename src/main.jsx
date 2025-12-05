import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import  {Amplify}  from 'aws-amplify';
import awsExports from './aws-exports.js';



Amplify.configure(awsExports);

const pages = [
  { name: 'Log Your Dream', path: '/LogDream' },
  { name: 'View Dream Journal', path: '/ViewDreamJournal' },
  { name: 'Analyze Dreams', path: '/AnalyzeDreams' },
  { name: 'Settings', path: '/Settings' },
  { name: 'Sign Up', path: '/SignUp' },
  { name: 'Login', path: '/Login'}
]

window.__pages = pages;

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App pages={pages} />
  </StrictMode>,
)
