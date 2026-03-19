import { useState, useEffect } from 'react';

const EmployeeForm = ({ onSubmit, editEmployee, onCancel }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    address: '',
    phone: ''
  });

  useEffect(() => {
    if (editEmployee) {
      setFormData(editEmployee);
    } else {
      setFormData({ firstName: '', lastName: '', email: '', address: '', phone: '' });
    }
  }, [editEmployee]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.address || !formData.phone) {
      alert('Please fill in all fields');
      return;
    }
    onSubmit(formData);
    setFormData({ firstName: '', lastName: '', email: '', address: '', phone: '' });
  };

  return (
    <div className="content-box">
      <div className="section-header">
        {editEmployee ? 'Update Employee' : 'New Employee'}
      </div>
      <div className="content-body">
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <label htmlFor="firstName">First Name</label>
            <input
              type="text"
              id="firstName"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              required
            />

            <label htmlFor="lastName">Last Name</label>
            <input
              type="text"
              id="lastName"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              required
            />

            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <label htmlFor="address">Address</label>
            <textarea
              id="address"
              name="address"
              rows="3"
              value={formData.address}
              onChange={handleChange}
              required
            ></textarea>

            <label htmlFor="phone">Phone</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-actions">
            <button type="submit" className="btn btn-submit">
              {editEmployee ? 'Update' : 'Submit'}
            </button>
            {editEmployee && (
              <button type="button" className="btn btn-cancel" onClick={onCancel}>
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default EmployeeForm;
