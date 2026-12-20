import React from 'react';
function initials(student) {
  return `${student.firstName?.[0] || ''}${student.lastName?.[0] || ''}`.toUpperCase();
}

export default function StudentTable({ students, onEdit, onDelete }) {
  if (!students.length) {
    return <div className="empty-state"><div className="empty-icon">⌕</div><h3>No students found</h3><p>Try changing your search or add a new student record.</p></div>;
  }

  return (
    <div className="table-wrap">
      <table>
        <thead><tr><th>Student</th><th>Student ID</th><th>Course</th><th>Year</th><th>Status</th><th className="actions-heading">Actions</th></tr></thead>
        <tbody>
          {students.map(student => (
            <tr key={student._id}>
              <td><div className="student-cell"><span className="avatar">{initials(student)}</span><span><strong>{student.firstName} {student.lastName}</strong><small>{student.email}</small></span></div></td>
              <td className="muted-cell">{student.studentId}</td>
              <td>{student.course}</td>
              <td>Year {student.year}</td>
              <td><span className={`status-pill ${student.status.toLowerCase()}`}>{student.status}</span></td>
              <td><div className="row-actions"><button className="icon-button" onClick={() => onEdit(student)} aria-label={`Edit ${student.firstName}`}>✎</button><button className="icon-button delete-action" onClick={() => onDelete(student)} aria-label={`Delete ${student.firstName}`}>×</button></div></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
