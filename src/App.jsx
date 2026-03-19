import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login/Login';
import Dashboard from './components/Dashboard/Dashboard';
import Layout from './components/Layout';
import CustomerBooking from './components/CustomerBooking/CustomerBooking';
import Income from './components/Income/Income';
import GuestList from './components/GuestList/GuestList';
import GroupBooking from './components/GroupBooking/GroupBooking';
import RoomModification from './components/RoomModification/RoomModification';
import FoodModification from './components/FoodModification/FoodModification';
import './App.css';

function App() {
    // Check if user is logged in (you can modify this logic)
    const isAuthenticated = true; // Change this based on your auth logic

    return (
        <Router>
            <Routes>
                <Route path="/login" element={<Login />} />
                
                {/* Protected Routes with Layout */}
                <Route path="/dashboard" element={
                    <Layout>
                        <Dashboard />
                    </Layout>
                } />
                
                <Route path="/customer-booking" element={
                    <Layout>
                        <CustomerBooking />
                    </Layout>
                } />
                
                <Route path="/income" element={
                    <Layout>
                        <Income />
                    </Layout>
                } />
                
                <Route path="/guest-list" element={
                    <Layout>
                        <GuestList />
                    </Layout>
                } />
                
                <Route path="/group-booking" element={
                    <Layout>
                        <GroupBooking />
                    </Layout>
                } />
                
                <Route path="/room-modification" element={
                    <Layout>
                        <RoomModification />
                    </Layout>
                } />
                
                <Route path="/food-modification" element={
                    <Layout>
                        <FoodModification />
                    </Layout>
                } />
                
                {/* Default redirect */}
                <Route path="/" element={<Navigate to="/dashboard" />} />
            </Routes>
        </Router>
    );
}

export default App;