import React, { useState, useEffect } from 'react';
import axios from 'axios';
import EmployeeList from './components/EmployeeList';
import EmployeeForm from './components/EmployeeForm';
import { Users } from 'lucide-react';
import './index.css';

const API_URL = 'http://localhost:5005/api/employees';

function App() {
  const [employees, setEmployees] = useState([]);
  const [currentEmployee, setCurrentEmployee] = useState(null);

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      const response = await axios.get(API_URL);
      setEmployees(response.data);
    } catch (error) {
      console.error('Error fetching employees:', error);
    }
  };

  const handleSaveEmployee = async (employee) => {
    try {
      if (currentEmployee) {
        // Update
        await axios.put(`${API_URL}/${currentEmployee._id}`, employee);
      } else {
        // Create
        await axios.post(API_URL, employee);
      }
      fetchEmployees();
      setCurrentEmployee(null); // Reset form
    } catch (error) {
      console.error('Error saving employee:', error);
    }
  };

  const handleEdit = (employee) => {
    setCurrentEmployee(employee);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this employee?')) {
      try {
        await axios.delete(`${API_URL}/${id}`);
        fetchEmployees();
      } catch (error) {
        console.error('Error deleting employee:', error);
      }
    }
  };

  const handleCancelEdit = () => {
    setCurrentEmployee(null);
  };

  return (
    <div className="app-container">
      <h1>
        <Users style={{ verticalAlign: 'middle', marginRight: '10px' }} size={40} />
        Employee Management
      </h1>
      
      <EmployeeForm 
        currentEmployee={currentEmployee} 
        onSave={handleSaveEmployee} 
        onCancel={handleCancelEdit} 
      />
      
      <EmployeeList 
        employees={employees} 
        onEdit={handleEdit} 
        onDelete={handleDelete} 
      />
    </div>
  );
}

export default App;
