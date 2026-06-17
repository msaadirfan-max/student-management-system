import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div className="text-center py-5">
            <h1 className="display-4 mb-3 text-primary"> Student Management System</h1>
            <p className="lead mb-4 text-muted">
                Easily manage student information including adding, editing, viewing, and deleting students.
            </p>
            <div className="d-flex justify-content-center gap-3">
                <Link to="/students" className="btn btn-success btn-lg">
                    View Students
                </Link>
                <Link to="/add" className="btn btn-info btn-lg">
                    Add New Student
                </Link>
            </div>
        </div>
    );
};

export default Home;
