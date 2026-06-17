import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getStudents, deleteStudent } from '../services/studentService';
import StudentCard from '../components/students/StudentCard';
import Button from '../components/common/Button';
import Alert from '../components/common/Alert';

const StudentList = () => {
    const [students, setStudents] = useState([]);
    const [alert, setAlert] = useState(null);
    const navigate = useNavigate();

    const loadStudents = async () => {
        try {
            const data = await getStudents();
            setStudents(data);
        } catch (error) {
            setAlert({ type: 'danger', message: 'Failed to load students' });
        }
    };

    useEffect(() => {
        loadStudents();
    }, []);

    const handleDelete = async (id) => {
        try {
            await deleteStudent(id);
            await loadStudents();
            setAlert({ type: 'success', message: 'Student deleted successfully' });
        } catch (error) {
            setAlert({ type: 'danger', message: 'Failed to delete student' });
        } finally {
            setTimeout(() => setAlert(null), 3000);
        }
    };

    return (
        <div className="container mt-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h1>Student List</h1>
                <Button variant="success" onClick={() => navigate('/add')}>
                    Add New Student
                </Button>
            </div>

            {alert && <Alert type={alert.type} message={alert.message} />}

            {students.length === 0 ? (
                <div className="text-center py-5">
                    <h4>No students found</h4>
                    <p>Click the button above to add a new student</p>
                </div>
            ) : (
                <div className="row">
                    {students.map(student => (
                        <div className="col-md-6 col-lg-4 mb-4" key={student.id}>
                            <StudentCard
                                student={student}
                                onEdit={() => navigate(`/add/${student.id}`)}
                                onDelete={() => handleDelete(student.id)}
                            />
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default StudentList;
