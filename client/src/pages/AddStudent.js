import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getStudentById, addStudent, updateStudent } from '../services/studentService';
import StudentForm from '../components/students/StudentForm';
import Alert from '../components/common/Alert';

const AddStudent = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [initialValues, setInitialValues] = useState(null);
    const [alert, setAlert] = useState(null);
    const isEditing = !!id;

    useEffect(() => {
        if (id) {
            (async () => {
                const student = await getStudentById(id);
                if (student) {
                    setInitialValues(student);
                } else {
                    navigate('/students');
                }
            })();
        }
    }, [id, navigate]);

    const handleSubmit = async (values, { setSubmitting }) => {
        try {
            if (isEditing) {
                await updateStudent(id, values);
                setAlert({ type: 'success', message: 'Student updated successfully' });
            } else {
                await addStudent(values);
                setAlert({ type: 'success', message: 'Student added successfully' });
            }

            setTimeout(() => {
                navigate('/students');
            }, 1500);
        } catch (error) {
            setAlert({ type: 'danger', message: error.message || 'An error occurred' });
        } finally {
            setSubmitting(false);
        }
    };

    if (isEditing && !initialValues) return <div>Loading...</div>;

    return (
        <div className="container mt-4">
            <h1>{isEditing ? 'Edit Student' : 'Add New Student'}</h1>

            {alert && <Alert type={alert.type} message={alert.message} />}

            <div className="row justify-content-center">
                <div className="col-md-8 col-lg-6">
                    <StudentForm
                        initialValues={initialValues || {
                            name: '',
                            rollNumber: '',
                            class: '',
                            email: '',
                            phone: ''
                        }}
                        onSubmit={handleSubmit}
                        isEditing={isEditing}
                    />
                </div>
            </div>
        </div>
    );
};

export default AddStudent;
