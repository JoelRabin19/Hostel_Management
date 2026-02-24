import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function WardenDashboard() {
  const [leaveApplications, setLeaveApplications] = useState([]);

  useEffect(() => {
    // Load applications from localStorage
    const savedApplications = JSON.parse(localStorage.getItem('leaveApplications') || '[]');
    setLeaveApplications(savedApplications);
  }, []);

  const handleStatusUpdate = (submittedDate, newStatus) => {
    // Get current applications
    const applications = JSON.parse(localStorage.getItem('leaveApplications') || '[]');
    
    // Update status of the specific application
    const updatedApplications = applications.map(app => 
      app.submittedDate === submittedDate ? { ...app, status: newStatus } : app
    );
    
    // Save back to localStorage
    localStorage.setItem('leaveApplications', JSON.stringify(updatedApplications));
    
    // Update state
    setLeaveApplications(updatedApplications);
  };

  return (
    <div className="container">
      <div className="dashboard-container">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2>Warden Dashboard</h2>
          <Link to="/" className="btn btn-secondary">Logout</Link>
        </div>
        <div className="mb-4">
          <h4>Leave Applications</h4>
          {leaveApplications.length > 0 ? (
            <div className="table-responsive">
              <table className="table table-hover">
                <thead>
                  <tr>
                    <th>Student Name</th>
                    <th>Roll No.</th>
                    <th>Reg. No.</th>
                    <th>Department</th>
                    <th>From Date</th>
                    <th>To Date</th>
                    <th>Reason</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {leaveApplications.map(application => (
                    <tr key={application.submittedDate}>
                      <td>{application.studentName}</td>
                      <td>{application.rollNumber}</td>
                      <td>{application.registerNumber}</td>
                      <td>{application.department}</td>
                      <td>{application.fromDate}</td>
                      <td>{application.toDate}</td>
                      <td>{application.reason}</td>
                      <td>
                        <span className={`status-${application.status}`}>
                          {application.status.charAt(0).toUpperCase() + application.status.slice(1)}
                        </span>
                      </td>
                      <td>
                        {application.status === 'pending' && (
                          <div className="btn-group">
                            <button
                              onClick={() => handleStatusUpdate(application.submittedDate, 'approved')}
                              className="btn btn-sm btn-success"
                            >
                              Approve
                            </button>
                            <button
                              onClick={() => handleStatusUpdate(application.submittedDate, 'rejected')}
                              className="btn btn-sm btn-danger"
                            >
                              Reject
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center p-4 bg-light rounded">
              <p className="mb-0">No leave applications to review at this time.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default WardenDashboard;