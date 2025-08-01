import React from 'react';
import logo from './logo.svg';
// import { Counter } from './features/counter/Counter';
import './App.css';
import Header from './Header';
import Sidebar from './Sidebar';
import {
  BrowserRouter as Router,
  Routes, // Changed from Switch to Routes
  Route,
  Link
} from "react-router-dom";
import EmailList from './EmailList';
import Mail from './Mail';
import SendMail from './SendMail';
import { useSelector } from 'react-redux';
import { selectSendMessageIsOpen } from './features/mailSlice'; // Import the selector

function App() {
  const sendMessageIsOpen = useSelector(selectSendMessageIsOpen); 
  console.log("Redux state sendMessageIsOpen:", sendMessageIsOpen)// This should be connected to your Redux state
  return (
    <Router>
      <div className="App">
        <Header />

        <div className='app__body'>
          <Sidebar />

          <Routes> 
            <Route path='/mail' element={<Mail />} /> {/* Use element prop */}
            <Route path='/' element={<EmailList />} /> {/* Use element prop */}
          </Routes>
        </div>
        {sendMessageIsOpen && <SendMail />}
        console.log("sendMessageIsOpen", sendMessageIsOpen);

      </div>
    </Router>
  );
}

export default App;