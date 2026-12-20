import React from 'react';
import StudentForm from './StudentForm';

export default function StudentModal({ student, onSave, onClose, saving }) {
  return (
    <div className="modal-backdrop" onMouseDown={event => { if (event.target === event.currentTarget) onClose(); }}>
      <section className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div className="modal-heading"><div><p className="eyebrow">STUDENT RECORD</p><h2 id="modal-title">{student ? 'Edit student' : 'Add a student'}</h2><p>Enter the student's academic and contact details.</p></div><button className="close-button" onClick={onClose} aria-label="Close dialog">×</button></div>
        <StudentForm student={student} onSave={onSave} onCancel={onClose} saving={saving} />
      </section>
    </div>
  );
}
