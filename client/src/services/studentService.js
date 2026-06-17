const API_URL = process.env.REACT_APP_API_URL || '/api/students';

const normalize = (student) => ({ ...student, id: student._id });

export const getStudents = async () => {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error('Failed to fetch students');
    const data = await res.json();
    return data.map(normalize);
};

export const getStudentById = async (id) => {
    const res = await fetch(`${API_URL}/${id}`);
    if (!res.ok) return null;
    const data = await res.json();
    return normalize(data);
};

export const addStudent = async (student) => {
    const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(student),
    });
    if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.message || 'Failed to add student');
    }
    return normalize(await res.json());
};

export const updateStudent = async (id, updatedStudent) => {
    const res = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedStudent),
    });
    if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.message || 'Failed to update student');
    }
    return normalize(await res.json());
};

export const deleteStudent = async (id) => {
    const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('Failed to delete student');
    return res.json();
};
