import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from '../pages/Home';
import StudentList from '../pages/StudentList';
import AddStudent from '../pages/AddStudent';
import NotFound from '../pages/NotFound';

const AppRoutes = () => {
    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/students" element={<StudentList />} />
            <Route path="/add" element={<AddStudent />} />
            <Route path="/add/:id" element={<AddStudent />} />
            <Route path="*" element={<NotFound />} />
        </Routes>
    );
};

export default AppRoutes;
