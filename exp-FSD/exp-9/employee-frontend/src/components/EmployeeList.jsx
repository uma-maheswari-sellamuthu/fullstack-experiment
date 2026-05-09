import React from 'react';
import { Edit2, Trash2 } from 'lucide-react';

function EmployeeList({ employees, onEdit, onDelete }) {
  if (employees.length === 0) {
    return (
      <div className="glass-panel fade-in" style={{ textAlign: 'center', padding: '3rem' }}>
        <p style={{ color: 'var(--text-muted)' }}>No employees found. Add one to get started!</p>
      </div>
    );
  }

  return (
    <div className="glass-panel fade-in table-container">
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Position</th>
            <th>Salary</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((employee) => (
            <tr key={employee._id}>
              <td style={{ fontWeight: 500 }}>{employee.name}</td>
              <td style={{ color: 'var(--text-muted)' }}>{employee.email}</td>
              <td>{employee.position}</td>
              <td>
                <span className="salary-badge">
                  ${employee.salary.toLocaleString()}
                </span>
              </td>
              <td>
                <div className="actions">
                  <button 
                    className="btn btn-sm" 
                    style={{ background: 'rgba(99, 102, 241, 0.1)', color: 'var(--accent)' }}
                    onClick={() => onEdit(employee)}
                    title="Edit"
                  >
                    <Edit2 size={14} />
                  </button>
                  <button 
                    className="btn btn-sm btn-danger" 
                    onClick={() => onDelete(employee._id)}
                    title="Delete"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default EmployeeList;
