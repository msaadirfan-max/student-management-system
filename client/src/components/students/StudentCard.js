import React from 'react';
import Button from '../common/Button';

const StudentCard = ({ student, onEdit, onDelete }) => {
    return (
        <div className="card mb-3">
            <div className="card-body">
                <h5 className="card-title">{student.name}</h5>
                <p className="card-text">Roll Number: {student.rollNumber}</p>
                <p className="card-text">Class: {student.class}</p>
                <div className="d-flex gap-2">
                    <Button variant="warning" onClick={() => onEdit(student)}>
                        Edit
                    </Button>
                    <Button variant="danger" onClick={() => onDelete(student.id)}>
                        Delete
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default StudentCard;
