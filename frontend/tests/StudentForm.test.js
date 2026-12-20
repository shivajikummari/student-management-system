import { render, screen, fireEvent } from '@testing-library/react';
import StudentForm from '../src/components/StudentForm';

const onSave = jest.fn();
const onCancel = jest.fn();

describe('StudentForm error handling', () => {
  test('displays "Student ID is required." when studentId is blank', () => {
    render(
      <StudentForm
        student={{ studentId: '', firstName: 'A', lastName: 'B', email: 'a@b.c', phone: '', course: '', year: 1, status: 'Active' }}
        onSave={onSave}
        onCancel={onCancel}
        saving={false}
      />
    );
    fireEvent.click(screen.getByRole('button', { name: /save/i }));
    expect(screen.getByRole('alert')).toHaveTextContent('Student ID is required.');
  });

  test('displays "First name is required." when first name blank', () => {
    render(
      <StudentForm
        student={{ studentId: 'STU1', firstName: '', lastName: 'B', email: 'a@b.c', phone: '', course: '', year: 1, status: 'Active' }}
        onSave={onSave}
        onCancel={onCancel}
        saving={false}
      />
    );
    fireEvent.click(screen.getByRole('button', { name: /save/i }));
    expect(screen.getByRole('alert')).toHaveTextContent('First name is required.');
  });

  test('displays "Last name is required." when last name blank', () => {
    render(
      <StudentForm
        student={{ studentId: 'STU1', firstName: 'A', lastName: '', email: 'a@b.c', phone: '', course: '', year: 1, status: 'Active' }}
        onSave={onSave}
        onCancel={onCancel}
        saving={false}
      />
    );
    fireEvent.click(screen.getByRole('button', { name: /save/i }));
    expect(screen.getByRole('alert')).toHaveTextContent('Last name is required.');
  });

  test('displays "Email is required." when email blank', () => {
    render(
      <StudentForm
        student={{ studentId: 'STU1', firstName: 'A', lastName: 'B', email: '', phone: '', course: '', year: 1, status: 'Active' }}
        onSave={onSave}
        onCancel={onCancel}
        saving={false}
      />
    );
    fireEvent.click(screen.getByRole('button', { name: /save/i }));
    expect(screen.getByRole('alert')).toHaveTextContent('Email is required.');
  });

  test('displays "Course is required." when course blank', () => {
    render(
      <StudentForm
        student={{ studentId: 'STU1', firstName: 'A', lastName: 'B', email: 'a@b.c', phone: '', course: '', year: 1, status: 'Active' }}
        onSave={onSave}
        onCancel={onCancel}
        saving={false}
      />
    );
    fireEvent.click(screen.getByRole('button', { name: /save/i }));
    expect(screen.getByRole('alert')).toHaveTextContent('Course is required.');
  });

  test('shows email format error with example text when invalid email entered', () => {
    render(
      <StudentForm
        student={{ studentId: 'STU1', firstName: 'A', lastName: 'B', email: 'not-an-email', phone: '', course: 'CSE', year: 1, status: 'Active' }}
        onSave={onSave}
        onCancel={onCancel}
        saving={false}
      />
    );
    fireEvent.click(screen.getByRole('button', { name: /save/i }));
    expect(screen.getByRole('alert')).toHaveTextContent('Please enter a valid email address (e.g., name@example.com).');
  });

  test('shows phone number error if not exactly 10 digits', () => {
    render(
      <StudentForm
        student={{ studentId: 'STU1', firstName: 'A', lastName: 'B', email: 'a@b.c', phone: '1234567', course: 'CSE', year: 1, status: 'Active' }}
        onSave={onSave}
        onCancel={onCancel}
        saving={false}
      />
    );
    fireEvent.click(screen.getByRole('button', { name: /save/i }));
    expect(screen.getByRole('alert')).toHaveTextContent('Phone number must contain exactly 10 digits.');
  });

  test('shows first name length limit error when > 50 chars', () => {
    const longName = 'A'.repeat(51);
    render(
      <StudentForm
        student={{ studentId: 'STU1', firstName: longName, lastName: 'B', email: 'a@b.c', phone: '', course: 'CSE', year: 1, status: 'Active' }}
        onSave={onSave}
        onCancel={onCancel}
        saving={false}
      />
    );
    fireEvent.click(screen.getByRole('button', { name: /save/i }));
    expect(screen.getByRole('alert')).toHaveTextContent('First name cannot exceed 50 characters.');
  });

  test('shows last name length limit error when > 50 chars', () => {
    const longName = 'A'.repeat(51);
    render(
      <StudentForm
        student={{ studentId: 'STU1', firstName: 'A', lastName: longName, email: 'a@b.c', phone: '', course: 'CSE', year: 1, status: 'Active' }}
        onSave={onSave}
        onCancel={onCancel}
        saving={false}
      />
    );
    fireEvent.click(screen.getByRole('button', { name: /save/i }));
    expect(screen.getByRole('alert')).toHaveTextContent('Last name cannot exceed 50 characters.');
  });

  test('shows academic year must be between 1 and 6 error when year is 0', () => {
    render(
      <StudentForm
        student={{ studentId: 'STU1', firstName: 'A', lastName: 'B', email: 'a@b.c', phone: '', course: 'CSE', year: 0, status: 'Active' }}
        onSave={onSave}
        onCancel={onCancel}
        saving={false}
      />
    );
    fireEvent.click(screen.getByRole('button', { name: /save/i }));
    expect(screen.getByRole('alert')).toHaveTextContent('Academic year must be a number between 1 and 6.');
  });

  test('shows academic year must be between 1 and 6 error when year is 7', () => {
    render(
      <StudentForm
        student={{ studentId: 'STU1', firstName: 'A', lastName: 'B', email: 'a@b.c', phone: '', course: 'CSE', year: 7, status: 'Active' }}
        onSave={onSave}
        onCancel={onCancel}
        saving={false}
      />
    );
    fireEvent.click(screen.getByRole('button', { name: /save/i }));
    expect(screen.getByRole('alert')).toHaveTextContent('Academic year must be a number between 1 and 6.');
  });
});