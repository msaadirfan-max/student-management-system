import React from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import Button from '../common/Button';

const StudentForm = ({
    initialValues = { name: '', rollNumber: '', class: '', email: '', phone: '' },
    onSubmit,
    isEditing = false
}) => {
    const validationSchema = Yup.object().shape({
        name: Yup.string().required('Name is required'),
        rollNumber: Yup.string().required('Roll number is required'),
        class: Yup.string().required('Class is required'),
        email: Yup.string().email('Invalid email').required('Email is required'),
        phone: Yup.string().matches(/^[0-9]*$/, 'Must be only digits')
    });

    return (
        <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={onSubmit}
        >
            {({ isSubmitting, errors, touched }) => (
                <Form className="border p-4 rounded">
                    <div className="mb-3">
                        <label htmlFor="name" className="form-label">Name</label>
                        <Field
                            type="text"
                            name="name"
                            className={`form-control ${errors.name && touched.name ? 'is-invalid' : ''}`}
                        />
                        <ErrorMessage name="name" component="div" className="invalid-feedback" />
                    </div>

                    <div className="mb-3">
                        <label htmlFor="rollNumber" className="form-label">Roll Number</label>
                        <Field
                            type="text"
                            name="rollNumber"
                            className={`form-control ${errors.rollNumber && touched.rollNumber ? 'is-invalid' : ''}`}
                        />
                        <ErrorMessage name="rollNumber" component="div" className="invalid-feedback" />
                    </div>

                    <div className="mb-3">
                        <label htmlFor="class" className="form-label">Class</label>
                        <Field
                            type="text"
                            name="class"
                            className={`form-control ${errors.class && touched.class ? 'is-invalid' : ''}`}
                        />
                        <ErrorMessage name="class" component="div" className="invalid-feedback" />
                    </div>

                    <div className="mb-3">
                        <label htmlFor="email" className="form-label">Email</label>
                        <Field
                            type="email"
                            name="email"
                            className={`form-control ${errors.email && touched.email ? 'is-invalid' : ''}`}
                        />
                        <ErrorMessage name="email" component="div" className="invalid-feedback" />
                    </div>

                    <div className="mb-3">
                        <label htmlFor="phone" className="form-label">Phone</label>
                        <Field
                            type="text"
                            name="phone"
                            className={`form-control ${errors.phone && touched.phone ? 'is-invalid' : ''}`}
                        />
                        <ErrorMessage name="phone" component="div" className="invalid-feedback" />
                    </div>

                    <Button type="submit" variant="primary" disabled={isSubmitting}>
                        {isEditing ? 'Update Student' : 'Add Student'}
                    </Button>
                </Form>
            )}
        </Formik>
    );
};

export default StudentForm;
