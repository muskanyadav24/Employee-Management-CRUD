import { useState, useEffect } from 'react'
import EmployeeForm from './components/EmployeeForm'
import EmployeeList from './components/EmployeeList'
import './index.css'

function App() {
  const [employees, setEmployees] = useState(() => {
    const saved = localStorage.getItem('employees_v2'); // Use new key for new schema
    return saved ? JSON.parse(saved) : [];
  });
  const [editingEmployee, setEditingEmployee] = useState(null);

  useEffect(() => {
    localStorage.setItem('employees_v2', JSON.stringify(employees));
  }, [employees]);

  const handleAddOrUpdate = (employeeData) => {
    if (editingEmployee) {
      setEmployees(employees.map(emp => 
        emp.id === editingEmployee.id ? { ...employeeData, id: emp.id } : emp
      ));
      setEditingEmployee(null);
    } else {
      const newEmployee = {
        ...employeeData,
        id: crypto.randomUUID()
      };
      setEmployees([...employees, newEmployee]);
    }
  };

  const handleEdit = (employee) => {
    setEditingEmployee(employee);
    window.scrollTo({ top: 300, behavior: 'smooth' });
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this employee?')) {
      setEmployees(employees.filter(emp => emp.id !== id));
    }
  };

  const handleView = (employee) => {
    alert(`Viewing Details:\n\nName: ${employee.firstName} ${employee.lastName}\nEmail: ${employee.email}\nAddress: ${employee.address}\nPhone: ${employee.phone}`);
  };

  const handleCancelEdit = () => {
    setEditingEmployee(null);
  };

  return (
    <div className="container">
      <nav className="navbar">
        <div className="nav-left">
          <span>🏠</span>
          <span>Employee Management</span>
        </div>
        <div className="nav-right">
          <span>👤</span> Employee Management
        </div>
      </nav>

      <h1 className="main-title">Employee Management CRUD</h1>

      <main>
        <EmployeeForm 
          onSubmit={handleAddOrUpdate} 
          editEmployee={editingEmployee}
          onCancel={handleCancelEdit}
        />

        <hr className="divider" />

        <EmployeeList 
          employees={employees} 
          onEdit={handleEdit} 
          onDelete={handleDelete} 
          onView={handleView}
        />
      </main>
    </div>
  )
}

export default App
