import React, { useState, useEffect } from 'react';
import { Save, X } from 'lucide-react';

function EmployeeForm({ currentEmployee, onSave, onCancel }) {
  const [employee, setEmployee] = useState({
    name: '',
    email: '',
    position: '',
    salary: ''
  });

  useEffect(() => {
    if (currentEmployee) {
      setEmployee(currentEmployee);
    } else {
      setEmployee({ name: '', email: '', position: '', salary: '' });
    }
  }, [currentEmployee]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEmployee({ ...employee, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(employee);
  };

  return (
    <div className="glass-panel fade-in">
      <h2>{currentEmployee ? 'Edit Employee' : 'Add New Employee'}</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div className="form-group">
            <label>Name</label>
            <input 
              type="text" 
              className="form-control" 
              name="name" 
              value={employee.name} 
              onChange={handleChange} 
              required 
              placeholder="John Doe"
            />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input 
              type="email" 
              className="form-control" 
              name="email" 
              value={employee.email} 
              onChange={handleChange} 
              required 
              placeholder="john@example.com"
            />
          </div>
          <div className="form-group">
            <label>Position</label>
            <input 
              type="text" 
              className="form-control" 
              name="position" 
              value={employee.position} 
              onChange={handleChange} 
              required 
              placeholder="Software Engineer"
            />
          </div>
          <div className="form-group">
            <label>Salary</label>
            <input 
              type="number" 
              className="form-control" 
              name="salary" 
              value={employee.salary} 
              onChange={handleChange} 
              required 
              placeholder="75000"
            />
          </div>
        </div>
        <div className="actions" style={{ marginTop: '1rem' }}>
          <button type="submit" className="btn btn-primary">
            <Save size={18} />
            {currentEmployee ? 'Update Employee' : 'Save Employee'}
          </button>
          {currentEmployee && (
            <button type="button" className="btn" onClick={onCancel} style={{ background: 'transparent', color: 'var(--text-muted)', border: '1px solid var(--border-color)' }}>
              <X size={18} />
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default EmployeeForm;
