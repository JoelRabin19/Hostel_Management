import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function LeaveForm() {
  const [formData, setFormData] = useState({
    studentName: '',
    rollNumber: '',
    registerNumber: '',
    department: '',
    fromDate: '',
    toDate: '',
    reason: ''
  });
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Get existing applications or initialize empty array
    const existingApplications = JSON.parse(localStorage.getItem('leaveApplications') || '[]');
    
    // Create new application with status and submitted timestamp
    const newApplication = {
      ...formData,
      status: 'pending',
      submittedDate: new Date().toISOString()
    };
    
    // Add new application to array
    existingApplications.push(newApplication);
    
    // Save back to localStorage
    localStorage.setItem('leaveApplications', JSON.stringify(existingApplications));
    
    // Navigate back to dashboard
    navigate('/student-dashboard');
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  return (
    <div className="container">
      <div className="dashboard-container">
        <h2 className="mb-4">New Leave Application</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="studentName" className="form-label">Student Name</label>
            <input
              type="text"
              className="form-control"
              id="studentName"
              name="studentName"
              value={formData.studentName}
              onChange={handleChange}
              required
            />
          </div>
          <div className="mb-3">
            <label htmlFor="rollNumber" className="form-label">Roll Number</label>
            <input
              type="text"
              className="form-control"
              id="rollNumber"
              name="rollNumber"
              value={formData.rollNumber}
              onChange={handleChange}
              required
            />
          </div>
          <div className="mb-3">
            <label htmlFor="registerNumber" className="form-label">Register Number</label>
            <input
              type="text"
              className="form-control"
              id="registerNumber"
              name="registerNumber"
              value={formData.registerNumber}
              onChange={handleChange}
              required
            />
          </div>
          <div className="mb-3">
            <label htmlFor="department" className="form-label">Department</label>
            <input
              type="text"
              className="form-control"
              id="department"
              name="department"
              value={formData.department}
              onChange={handleChange}
              required
            />
          </div>
          <div className="mb-3">
            <label htmlFor="fromDate" className="form-label">From Date</label>
            <input
              type="date"
              className="form-control"
              id="fromDate"
              name="fromDate"
              value={formData.fromDate}
              onChange={handleChange}
              required
            />
          </div>
          <div className="mb-3">
            <label htmlFor="toDate" className="form-label">To Date</label>
            <input
              type="date"
              className="form-control"
              id="toDate"
              name="toDate"
              value={formData.toDate}
              onChange={handleChange}
              required
            />
          </div>
          <div className="mb-3">
            <label htmlFor="reason" className="form-label">Reason</label>
            <textarea
              className="form-control"
              id="reason"
              name="reason"
              value={formData.reason}
              onChange={handleChange}
              rows="3"
              required
            ></textarea>
          </div>
          <div className="d-flex justify-content-between">
            <button type="button" className="btn btn-secondary" onClick={() => navigate('/student-dashboard')}>Cancel</button>
            <button type="submit" className="btn btn-primary">Submit Application</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default LeaveForm;