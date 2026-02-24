import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { QRCodeCanvas } from "qrcode.react";  // ✅ use QRCodeCanvas for v3+

function StudentDashboard() {
  const [leaveApplications, setLeaveApplications] = useState([]);
  const [approvedLeave, setApprovedLeave] = useState(null);

  useEffect(() => {
    const savedApplications = JSON.parse(localStorage.getItem('leaveApplications') || '[]');
    setLeaveApplications(savedApplications);
  }, []);

  return (
    <div className="container">
      <div className="dashboard-container">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2>Student Dashboard</h2>
          <div>
            <Link to="/leave-form" className="btn btn-primary me-2">New Leave Application</Link>
            <Link to="/" className="btn btn-secondary">Logout</Link>
          </div>
        </div>

        <div className="mb-4">
          <h4>Your Leave Applications</h4>
          {leaveApplications.length > 0 ? (
            <div className="table-responsive">
              <table className="table table-hover">
                <thead>
                  <tr>
                    <th>Name</th>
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
                        <button
                          className="btn btn-sm btn-primary"
                          disabled={application.status !== 'approved'}
                          onClick={() => {
                            if (approvedLeave && approvedLeave.submittedDate === application.submittedDate) {
                              setApprovedLeave(null);
                            } else {
                              setApprovedLeave(application);
                            }
                          }}
                        >
                          {approvedLeave && approvedLeave.submittedDate === application.submittedDate ? 'Hide QR' : 'View QR'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center p-4 bg-light rounded">
              <p className="mb-0">No leave applications yet. Click "New Leave Application" to create one.</p>
            </div>
          )}
        </div>

        {approvedLeave && (
          <div className="approved-section text-center p-4 bg-success bg-opacity-10 rounded">
            <h4>✅ Leave Approved</h4>
            <p><strong>Name:</strong> {approvedLeave.studentName}</p>
            <p><strong>Roll No:</strong> {approvedLeave.rollNumber}</p>
            <p><strong>Reg. No.:</strong> {approvedLeave.registerNumber}</p>
            <p><strong>Department:</strong> {approvedLeave.department}</p>
            <p><strong>From:</strong> {approvedLeave.fromDate}</p>
            <p><strong>To:</strong> {approvedLeave.toDate}</p>
            <p><strong>Reason:</strong> {approvedLeave.reason}</p>

            <div className="d-flex justify-content-center mt-3">
            <QRCodeCanvas
            value={JSON.stringify(approvedLeave)}
            size={200}
            bgColor="#ffffff"
            fgColor="#000000"
            level="H"
            />

              </div>
            <p className="mt-2">Scan this QR code at the gate</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default StudentDashboard;
