const EmployeeList = ({ employees, onEdit, onDelete, onView }) => {
  if (employees.length === 0) {
    return (
      <div className="content-box">
        <div className="section-header">Manage Employees</div>
        <div className="content-body" style={{ textAlign: 'center', color: '#666' }}>
          No employees found. Add some to get started!
        </div>
      </div>
    );
  }

  return (
    <div className="content-box">
      <div className="section-header">Manage Employees</div>
      <div className="content-body" style={{ padding: 0 }}>
        <table className="employee-table">
          <thead>
            <tr>
              <th>First Name</th>
              <th>Last Name</th>
              <th>Email</th>
              <th>Address</th>
              <th>Phone</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((emp) => (
              <tr key={emp.id}>
                <td>{emp.firstName}</td>
                <td>{emp.lastName}</td>
                <td>{emp.email}</td>
                <td>{emp.address}</td>
                <td>{emp.phone}</td>
                <td className="action-icons">
                  <span className="icon icon-view" title="View" onClick={() => onView(emp)}>👁️</span>
                  <span className="icon icon-edit" title="Edit" onClick={() => onEdit(emp)}>✏️</span>
                  <span className="icon icon-delete" title="Delete" onClick={() => onDelete(emp.id)}>🗑️</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default EmployeeList;
