import React from 'react';
import { useEffect, useState } from 'react';

const emptyStudent = {
  studentId: '', firstName: '', lastName: '', email: '', phone: '',
  course: '', year: '1', status: 'Active'
};

export default function StudentForm({ student, onSave, onCancel, saving }) {
  const [form, setForm] = useState(emptyStudent);
  const [formError, setFormError] = useState('');

  useEffect(() => {
    if (student) {
      setForm({
        studentId: student.studentId || '',
        firstName: student.firstName || '',
        lastName: student.lastName || '',
        email: student.email || '',
        phone: student.phone || '',
        course: student.course || '',
        year: String(student.year || 1),
        status: student.status || 'Active'
      });
    } else {
      setForm(emptyStudent);
    }
    setFormError('');
  }, [student]);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm(current => ({ ...current, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    setFormError('');

    if (!form.studentId.trim()) { setFormError('Student ID is required.'); return; }
    if (!form.firstName.trim()) { setFormError('First name is required.'); return; }
    if (!form.lastName.trim()) { setFormError('Last name is required.'); return; }
    if (!form.email.trim()) { setFormError('Email is required.'); return; }
    if (!form.course.trim()) { setFormError('Course is required.'); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) { setFormError('Please enter a valid email address (e.g., name@example.com).'); return; }
    if (form.phone && !/^\d{10}$/.test(form.phone)) { setFormError('Phone number must contain exactly 10 digits.'); return; }
    if (form.firstName.length > 50) { setFormError('First name cannot exceed 50 characters.'); return; }
    if (form.lastName.length > 50) { setFormError('Last name cannot exceed 50 characters.'); return; }
    if (!Number(form.year) || Number(form.year) < 1 || Number(form.year) > 6) { setFormError('Academic year must be a number between 1 and 6.'); return; }

    onSave({ ...form, year: Number(form.year) });
  }

  return (
    <form className="student-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <label>Student ID *<input name="studentId" value={form.studentId} onChange={handleChange} placeholder="e.g. STU1001" maxLength="20" required /></label>
        <label>Course *<select name="course" value={form.course} onChange={handleChange} required>
          <option value="">Select course</option>
          <option>Computer Science</option><option>Information Technology</option>
          <option>Electronics</option><option>Mechanical</option><option>Business Administration</option>
        </select></label>
        <label>First name *<input name="firstName" value={form.firstName} onChange={handleChange} placeholder="First name" maxLength="50" required /></label>
        <label>Last name *<input name="lastName" value={form.lastName} onChange={handleChange} placeholder="Last name" maxLength="50" required /></label>
        <label>Email address *<input type="email" name="email" value={form.email} onChange={handleChange} placeholder="student@example.com" required /></label>
        <label>Phone number<input name="phone" value={form.phone} onChange={handleChange} placeholder="10-digit mobile number" inputMode="numeric" maxLength="10" /></label>
        <label>Academic year *<select name="year" value={form.year} onChange={handleChange} required>
          {[1, 2, 3, 4, 5, 6].map(year => <option key={year} value={year}>Year {year}</option>)}
        </select></label>
        <label>Status<select name="status" value={form.status} onChange={handleChange}>
          <option>Active</option><option>Inactive</option>
        </select></label>
      </div>
      {formError && <p className="form-error" role="alert">{formError}</p>}
      <div className="form-actions">
        <button type="button" className="button button-light" onClick={onCancel}>Cancel</button>
        <button type="submit" className="button button-primary" disabled={saving}>{saving ? 'Saving...' : student ? 'Save changes' : 'Add student'}</button>
      </div>
    </form>
  );
}
