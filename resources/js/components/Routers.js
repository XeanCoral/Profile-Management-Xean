import React from 'react';
import ReactDOM from "react-dom";
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Example from "./Example";
import Home from './Home';
import ProfileManager from './ProfileManager';
import DashboardManager from './DashboardManager';
import ProfileTableManager from './ProfileTableManager';

export default function Routers() {
  return (
    <Router>
        <Routes>
            <Route path="/" element={<ProfileManager/>} />
            <Route path="/profiles" element={<ProfileManager/>} />
            <Route path="/dashboards" element={<DashboardManager/>} />
            <Route path="/profile-tables" element={<ProfileTableManager/>} />
            <Route path="/Profile_Tables" element={<ProfileTableManager/>} />
            <Route path="/example" element={<Example/>} />
            <Route path="/home" element={<Home/>} />
        </Routes>
    </Router>
  )
}

if(document.getElementById("root")) {
    // Remove StrictMode to prevent double API calls in development
    ReactDOM.render(<Routers />, document.getElementById("root"));
}