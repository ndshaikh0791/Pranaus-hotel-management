import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './components/Login/Login';
import Dashboard from './components/Dashboard/Dashboard';
import CustomerBooking from './components/CustomerBooking/CustomerBooking';
import Income from './components/Income/Income';
import GuestList from './components/GuestList/GuestList';
import GroupBooking from './components/GroupBooking/GroupBooking';
import RoomModification from './components/RoomModification/RoomModification';
import FoodModification from './components/FoodModification/FoodModification';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/customer-booking" element={<CustomerBooking />} />
          <Route path="/Income" element={<Income />} />
          <Route path="/GuestList" element={<GuestList />} />
          <Route path="/group-booking" element={<GroupBooking />} />
          <Route path="/room-modification" element={<RoomModification />} />
          <Route path="/food-modification" element={<FoodModification />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;