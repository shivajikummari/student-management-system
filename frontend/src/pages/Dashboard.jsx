import React, { useCallback, useEffect, useState } from 'react';
import StatCard from '../components/StatCard';
import StudentTable from '../components/StudentTable';
import StudentModal from '../components/StudentModal';
import { createStudent, fetchStudentStats, fetchStudents, getErrorMessage, removeStudent, updateStudent } from '../services/api';

export default function Dashboard() {
  const [students, setStudents] = useState([]);
  const [stats, setStats] = useState({ total: 0, active: 0, inactive: 0, courseCount: 0 });
  const [search, setSearch] = useState('');
  const [course, setCourse] = useState('');
  const [status, setStatus] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const loadData = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [studentResult, summary] = await Promise.all([
        fetchStudents({ search, course, status }),
        fetchStudentStats()
      ]);
      setStudents(studentResult.data);
      setStats(summary);
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    } finally {
      setLoading(false);
    }
  }, [search, course, status]);

  useEffect(() => {
    const timer = setTimeout(loadData, 250);
    return () => clearTimeout(timer);
  }, [loadData]);

  const courses = ['Business Administration', 'Computer Science', 'Electronics', 'Information Technology', 'Mechanical'];

  function openAddForm() {
    setEditingStudent(null);
    setModalOpen(true);
  }

  function openEditForm(student) {
    setEditingStudent(student);
    setModalOpen(true);
  }

  async function handleSave(studentDetails) {
    setSaving(true);
    setNotice('');
    try {
      if (editingStudent) {
        await updateStudent(editingStudent._id, studentDetails);
        setNotice('Student details updated.');
      } else {
        await createStudent(studentDetails);
        setNotice('New student added.');
      }
      setModalOpen(false);
      setEditingStudent(null);
      await loadData();
    } catch (saveError) {
      setError(getErrorMessage(saveError));
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(student) {
    const confirmed = window.confirm(`Delete ${student.firstName} ${student.lastName}'s record? This cannot be undone.`);
    if (!confirmed) return;
    setNotice('');
    try {
      await removeStudent(student._id);
      setNotice('Student record deleted.');
      await loadData();
    } catch (deleteError) {
      setError(getErrorMessage(deleteError));
    }
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand"><span className="brand-mark">C</span><span>Campus<span className="brand-light">Desk</span></span></div>
        <p className="nav-caption">WORKSPACE</p>
        <div className="nav-item active"><span>▦</span> Dashboard</div>
        <div className="nav-item"><span>♙</span> Students</div>
        <div className="sidebar-bottom"><div className="profile-avatar">AD</div><div><strong>Administrator</strong><small>Student office</small></div></div>
      </aside>

      <main className="main-content">
        <header className="topbar"><div><p className="eyebrow">OVERVIEW</p><h1>Student dashboard</h1></div><div className="topbar-right"><span className="today-label">Academic records</span><span className="profile-avatar small">AD</span></div></header>

        <section className="welcome-row"><div><h2>Good to see you</h2><p>Here's what's happening with your students today.</p></div><button className="button button-primary" onClick={openAddForm}><span>＋</span> Add student</button></section>

        {error && <div className="alert alert-error" role="alert"><span>{error}</span><button onClick={() => setError('')}>Dismiss</button></div>}
        {notice && <div className="alert alert-success" role="status"><span>{notice}</span><button onClick={() => setNotice('')}>Dismiss</button></div>}

        <section className="stats-grid">
          <StatCard label="Total students" value={stats.total} note="All registered records" icon="♙" tone="blue" />
          <StatCard label="Active students" value={stats.active} note="Currently enrolled" icon="✓" tone="green" />
          <StatCard label="Inactive students" value={stats.inactive} note="Not currently active" icon="◷" tone="orange" />
          <StatCard label="Courses" value={stats.courseCount} note="Courses represented" icon="▤" tone="purple" />
        </section>

        <section className="records-panel">
          <div className="panel-heading"><div><h2>Student records</h2><p>Manage and review student information.</p></div><span className="record-count">{students.length} records shown</span></div>
          <div className="filters-row">
            <div className="search-box"><span>⌕</span><input value={search} onChange={event => setSearch(event.target.value)} placeholder="Search name, email or student ID..." aria-label="Search students" /></div>
            <select value={course} onChange={event => setCourse(event.target.value)} aria-label="Filter by course"><option value="">All courses</option>{courses.map(item => <option key={item}>{item}</option>)}</select>
            <select value={status} onChange={event => setStatus(event.target.value)} aria-label="Filter by status"><option value="">All statuses</option><option>Active</option><option>Inactive</option></select>
          </div>
          {loading ? <div className="loading-state">Loading student records...</div> : <StudentTable students={students} onEdit={openEditForm} onDelete={handleDelete} />}
        </section>
        <footer className="page-footer">CampusDesk <span>•</span> Student records made simple</footer>
      </main>

      {modalOpen && <StudentModal student={editingStudent} onSave={handleSave} onClose={() => setModalOpen(false)} saving={saving} />}
    </div>
  );
}
