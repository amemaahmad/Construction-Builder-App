import React, { useState, useEffect } from 'react';
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import '../../styles/ClientDashboard.css';

// Mock Data
const mockClient = {
  id: 'CLI-001',
  name: 'Ahmad Construction Ltd',
  contactPerson: 'Ms. Aafa Ahmad',
  email: 'aafaAhmad@ahmadconstruction.com',
  phone: '+91-98765-43210',
  avatar: '🏢',
  address: 'Islamabad, Pakistan',
};

const mockProjects = [
  {
    id: 'PRJ-001',
    name: 'High-Rise Commercial Complex',
    location: 'Downtown Business District',
    manager: 'Ayesha Tariq',
    managerPhone: '+91-9876543210',
    managerEmail: 'ayesha@buildboard.com',
    status: 'In Progress',
    startDate: '2025-06-01',
    endDate: '2027-12-31',
    progress: 35,
    budget: 5000000,
    spent: 1750000,
    milestones: [
      { name: 'Foundation Complete', date: '2025-12-15', completed: true },
      { name: 'Structural Frame', date: '2026-06-30', completed: false },
      { name: 'Interior Work', date: '2027-06-30', completed: false },
    ],
    tasks: [
      { id: 'T1', name: 'Foundation Inspection', status: 'Completed', member: 'Nimra Abrar', startDate: '2025-06-01', endDate: '2025-12-15' },
      { id: 'T2', name: 'Steel Frame Assembly', status: 'In Progress', member: 'Saman Noor', startDate: '2025-12-16', endDate: '2026-06-30' },
      { id: 'T3', name: 'Electrical Wiring', status: 'Not Started', member: 'Malaika Arif', startDate: '2026-07-01', endDate: '2027-01-30' },
    ],
    documents: [
      { name: 'Project Blueprint.pdf', type: 'PDF', size: '2.4MB' },
      { name: 'Safety Plan.docx', type: 'DOCX', size: '1.2MB' },
      { name: 'Final Drawings.dwg', type: 'DWG', size: '5.8MB' },
    ],
  },
  {
    id: 'PRJ-002',
    name: 'Residential Township Phase-2',
    location: 'Suburban Area, North District',
    manager: 'eisha tariq',
    managerPhone: '+91-8765432109',
    managerEmail: 'eisha@buildboard.com',
    status: 'Planning',
    startDate: '2026-02-01',
    endDate: '2028-06-30',
    progress: 10,
    budget: 8500000,
    spent: 850000,
    milestones: [
      { name: 'Land Preparation', date: '2026-03-30', completed: false },
      { name: 'Infrastructure', date: '2026-12-31', completed: false },
    ],
    tasks: [
      { id: 'T4', name: 'Site Survey', status: 'In Progress', member: 'Ali Khan', startDate: '2026-02-01', endDate: '2026-03-30' },
    ],
    documents: [
      { name: 'Master Plan.pdf', type: 'PDF', size: '3.1MB' },
    ],
  },
  {
    id: 'PRJ-003',
    name: 'Highway Expansion Project',
    location: '50km Highway Route',
    manager: 'Humza Sohail',
    managerPhone: '+91-7654321098',
    managerEmail: 'humza@buildboard.com',
    status: 'Completed',
    startDate: '2024-09-01',
    endDate: '2025-12-31',
    progress: 100,
    budget: 12000000,
    spent: 12000000,
    milestones: [
      { name: 'Survey Complete', date: '2024-11-30', completed: true },
      { name: 'First 20km', date: '2025-09-30', completed: true },
    ],
    tasks: [
      { id: 'T5', name: 'Final Inspection', status: 'Completed', member: 'Robert Brown', startDate: '2025-12-01', endDate: '2025-12-31' },
    ],
    documents: [
      { name: 'Final Report.pdf', type: 'PDF', size: '4.2MB' },
    ],
  },
];

const mockPayments = [
  { id: 'PAY-001', projectId: 'PRJ-001', date: '2025-09-15', amount: 500000, status: 'Paid', description: 'Foundation Work' },
  { id: 'PAY-002', projectId: 'PRJ-001', date: '2025-12-20', amount: 750000, status: 'Paid', description: 'Structural Work' },
  { id: 'PAY-003', projectId: 'PRJ-001', date: '2026-01-15', amount: 500000, status: 'Pending', description: 'Ongoing Work' },
  { id: 'PAY-004', projectId: 'PRJ-002', date: '2026-02-28', amount: 850000, status: 'Pending', description: 'Site Preparation' },
];

const mockNotifications = [
  { id: 1, type: 'milestone', message: 'Foundation Complete - PRJ-001', icon: '🏁', time: '2h ago' },
  { id: 2, type: 'payment', message: 'Payment Due: PKR 500,000 for PRJ-001', icon: '💰', time: '5h ago' },
  { id: 3, type: 'document', message: 'New Document Uploaded: Safety Report', icon: '📄', time: '1d ago' },
  { id: 4, type: 'message', message: 'Rajesh Kumar: Project on track', icon: '💬', time: '1d ago' },
];

const projectProgressData = [
  { name: 'Commercial Complex', progress: 35 },
  { name: 'Residential Township', progress: 10 },
  { name: 'Highway Project', progress: 100 },
];

const budgetData = [
  { name: 'Commercial Complex', used: 1750000, total: 5000000 },
  { name: 'Residential Township', used: 850000, total: 8500000 },
  { name: 'Highway Project', used: 12000000, total: 12000000 },
];

const timelineData = [
  { month: 'Jun 2025', completed: 5, pending: 15 },
  { month: 'Sep 2025', completed: 12, pending: 8 },
  { month: 'Dec 2025', completed: 18, pending: 2 },
  { month: 'Mar 2026', completed: 20, pending: 10 },
  { month: 'Jun 2026', completed: 25, pending: 5 },
];

const COLORS = ['#1e90ff', '#00d4ff', '#00ff88'];

// ClientDashboard Component
const ClientDashboard = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [darkMode, setDarkMode] = useState(true);
  const [selectedProject, setSelectedProject] = useState(mockProjects[0]);
  const [expandedProjectId, setExpandedProjectId] = useState(mockProjects[0].id);
  const [messageText, setMessageText] = useState('');
  const [feedbackText, setFeedbackText] = useState('');
  const [approvalRequests, setApprovalRequests] = useState([]);
  const [client, setClient] = useState(mockClient);
  const [notificationPrefs, setNotificationPrefs] = useState({
    email: true,
    sms: true,
    milestones: true,
    payments: true,
    updates: true,
  });
  const [profileForm, setProfileForm] = useState({
    name: mockClient.name,
    email: mockClient.email,
    phone: mockClient.phone,
  });
  const [supportForm, setSupportForm] = useState({
    subject: '',
    message: '',
    type: 'General Inquiry',
  });
  const [messages, setMessages] = useState([
    { author: 'Ayesha Tariq', text: 'Project foundation work completed successfully!', time: '09:30 AM' },
    { author: 'You', text: 'Great! Can we proceed with structural work?', time: '10:15 AM' },
  ]);

  // Update time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Calculate Statistics
  const projectStats = {
    total: mockProjects.length,
    inProgress: mockProjects.filter(p => p.status === 'In Progress').length,
    completed: mockProjects.filter(p => p.status === 'Completed').length,
    planned: mockProjects.filter(p => p.status === 'Planning').length,
    pendingApprovals: approvalRequests.length,
    totalBudget: mockProjects.reduce((sum, p) => sum + p.budget, 0),
    totalSpent: mockProjects.reduce((sum, p) => sum + p.spent, 0),
  };

  // Handlers
  const handleSendMessage = () => {
    if (messageText.trim()) {
      setMessages([...messages, { author: client.contactPerson, text: messageText, time: 'Just now' }]);
      setMessageText('');
    }
  };

  const handleSubmitFeedback = () => {
    if (feedbackText.trim()) {
      alert('Feedback submitted successfully!\nThank you for your comments.');
      setFeedbackText('');
    }
  };

  const handleRequestApproval = (projectName) => {
    setApprovalRequests([...approvalRequests, { id: approvalRequests.length + 1, project: projectName, date: new Date().toLocaleDateString() }]);
    alert(`Approval request sent for ${projectName}`);
  };

  const handleSaveNotificationPrefs = () => {
    alert('Notification preferences saved!');
  };

  const handleSaveProfile = () => {
    if (profileForm.name && profileForm.email) {
      setClient({ ...client, name: profileForm.name, email: profileForm.email, phone: profileForm.phone });
      alert('Profile updated successfully!');
    }
  };

  const handleSubmitSupport = () => {
    if (supportForm.subject && supportForm.message) {
      alert(`Support ticket submitted!\nTicket ID: SUP-${Math.random().toString(36).substr(2, 9).toUpperCase()}`);
      setSupportForm({ subject: '', message: '', type: 'General Inquiry' });
    }
  };

  const handleDownloadDocument = (fileName) => {
    alert(`Downloading ${fileName}...`);
  };

  const handleDownloadReport = (reportType) => {
    alert(`Exporting ${reportType}...\nDownload will start in a moment!`);
  };

  const handleOpenUserGuide = () => {
    const guide = `BuildBoard User Guide\n\n1) Overview: Use the Project Details to view project progress and documents.\n2) Communication: Use the chat to message your Project Manager.\n3) Approvals: Click 'Request Approval' on any project to send a request.\n4) Documents: Download plans and certificates from Documents & Resources.\n5) Support: Submit a ticket from Help & Support if you need assistance.`;
    alert(guide);
  };

  const handleContactProjectManager = () => {
    const pm = selectedProject?.manager || 'Project Manager';
    const email = selectedProject?.managerEmail || 'Not available';
    const phone = selectedProject?.managerPhone || 'Not available';
    alert(`Contact Info:\n\nName: ${pm}\nEmail: ${email}\nPhone: ${phone}`);
  };

  const handleMoreFAQs = () => {
    const faqs = `More FAQs:\n\nQ1: How do I get detailed financials?\nA1: Request a Budget Report from Financial Overview.\n\nQ2: How are notifications sent?\nA2: Notifications follow your preferences in Profile & Settings.\n\nQ3: How do I escalate an issue?\nA3: Use the Support form and choose 'Complaint' or contact the Project Manager directly.`;
    alert(faqs);
  };

  return (
    <div className={`client-dashboard ${darkMode ? 'dark-mode' : 'light-mode'}`}>
      {/* Header Section */}
      <header className="dashboard-header">
        <div className="header-left">
          <div className="logo-section">
            <span className="logo">🏗️</span>
            <h1>BuildBoard - Client Dashboard</h1>
          </div>
        </div>
        <div className="header-right">
          <div className="theme-toggle">
            <button
              className="toggle-btn"
              onClick={() => setDarkMode(!darkMode)}
              title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {darkMode ? '☀️' : '🌙'}
            </button>
          </div>
          <div className="header-info">
            <span className="date-time">
              {currentTime.toLocaleDateString()} | {currentTime.toLocaleTimeString()}
            </span>
          </div>
        </div>
      </header>

      {/* Welcome Section */}
      <section className="welcome-section card">
        <div className="welcome-content">
          <div className="client-greeting">
            <h2>Welcome, {client.name}!</h2>
            <p className="role-subtitle">Client Contact: <strong>{client.contactPerson}</strong></p>
            <p className="system-message">
              You have {projectStats.inProgress} projects in progress, {projectStats.pendingApprovals} pending approvals, and {mockProjects.reduce((sum, p) => sum + p.tasks.filter(t => t.status === 'Completed').length, 0)} completed tasks.
            </p>
          </div>
          <div className="client-avatar">
            <span className="avatar-emoji">{client.avatar}</span>
          </div>
        </div>
      </section>

      {/* Summary Cards */}
      <section className="summary-cards">
        <div className="card metric-card">
          <div className="metric-icon">📊</div>
          <div className="metric-content">
            <p className="metric-label">Total Projects</p>
            <p className="metric-value">{projectStats.total}</p>
          </div>
        </div>

        <div className="card metric-card">
          <div className="metric-icon">⚙️</div>
          <div className="metric-content">
            <p className="metric-label">In Progress</p>
            <p className="metric-value">{projectStats.inProgress}</p>
          </div>
        </div>

        <div className="card metric-card">
          <div className="metric-icon">✅</div>
          <div className="metric-content">
            <p className="metric-label">Completed</p>
            <p className="metric-value">{projectStats.completed}</p>
          </div>
        </div>

        <div className="card metric-card">
          <div className="metric-icon">📋</div>
          <div className="metric-content">
            <p className="metric-label">Pending Approvals</p>
            <p className="metric-value">{projectStats.pendingApprovals}</p>
          </div>
        </div>

        <div className="card metric-card">
          <div className="metric-icon">💰</div>
          <div className="metric-content">
            <p className="metric-label">Budget Used</p>
            <p className="metric-value">{((projectStats.totalSpent / projectStats.totalBudget) * 100).toFixed(0)}%</p>
          </div>
        </div>

        <div className="card metric-card">
          <div className="metric-icon">🎯</div>
          <div className="metric-content">
            <p className="metric-label">Milestones</p>
            <p className="metric-value">{mockProjects.reduce((sum, p) => sum + p.milestones.filter(m => m.completed).length, 0)}</p>
          </div>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="dashboard-grid">
        {/* Left Column */}
        <div className="grid-left">
          {/* Project Details */}
          <section className="card section-card">
            <h3 className="section-title">📋 Project Details</h3>
            <div className="projects-list">
              {mockProjects.map(project => (
                <div
                  key={project.id}
                  className={`project-item ${expandedProjectId === project.id ? 'expanded' : ''}`}
                  onClick={() => {
                    setSelectedProject(project);
                    setExpandedProjectId(expandedProjectId === project.id ? null : project.id);
                  }}
                >
                  <div className="project-header">
                    <div>
                      <h4>{project.name}</h4>
                      <p className="project-location">📍 {project.location}</p>
                    </div>
                    <span className={`project-status status-${project.status.toLowerCase().replace(' ', '-')}`}>
                      {project.status}
                    </span>
                  </div>
                  <div className="project-meta">
                    <span>👤 {project.manager}</span>
                    <span>📅 {project.startDate} to {project.endDate}</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${project.progress}%` }}></div>
                  </div>
                  <p className="progress-text">{project.progress}% Complete</p>

                  {expandedProjectId === project.id && (
                    <div className="project-details-expanded">
                      <div className="detail-row">
                        <strong>Project Manager:</strong>
                        <div>
                          <p>{project.manager}</p>
                          <p>📧 {project.managerEmail}</p>
                          <p>📞 {project.managerPhone}</p>
                        </div>
                      </div>

                      <div className="detail-row">
                        <strong>Milestones:</strong>
                        <ul className="milestones-list">
                          {project.milestones.map((milestone, idx) => (
                            <li key={idx} className={milestone.completed ? 'completed' : ''}>
                              {milestone.completed ? '✅' : '⏳'} {milestone.name} - {milestone.date}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="detail-row">
                        <strong>Current Tasks:</strong>
                        <table className="tasks-table">
                          <thead>
                            <tr>
                              <th>Task</th>
                              <th>Status</th>
                              <th>Member</th>
                              <th>Deadline</th>
                            </tr>
                          </thead>
                          <tbody>
                            {project.tasks.map(task => (
                              <tr key={task.id}>
                                <td>{task.name}</td>
                                <td><span className={`status-badge status-${task.status.toLowerCase().replace(' ', '-')}`}>{task.status}</span></td>
                                <td>{task.member}</td>
                                <td>{task.endDate}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>

                      <div className="detail-row">
                        <strong>Documents:</strong>
                        <div className="documents-list">
                          {project.documents.map((doc, idx) => (
                            <div key={idx} className="doc-item">
                              <span>📄 {doc.name}</span>
                              <button onClick={() => handleDownloadDocument(doc.name)} className="download-link">Download</button>
                            </div>
                          ))}
                        </div>
                      </div>

                      <button className="approval-btn" onClick={() => handleRequestApproval(project.name)}>📝 Request Approval</button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Financial Overview */}
          <section className="card section-card">
            <h3 className="section-title">💰 Financial Overview</h3>
            <div className="financial-summary">
              <div className="finance-card">
                <p className="label">Total Budget</p>
                <p className="amount">PKR {(projectStats.totalBudget / 1000000).toFixed(1)}M</p>
              </div>
              <div className="finance-card">
                <p className="label">Amount Spent</p>
                <p className="amount">PKR {(projectStats.totalSpent / 1000000).toFixed(1)}M</p>
              </div>
              <div className="finance-card">
                <p className="label">Remaining</p>
                <p className="amount">PKR {((projectStats.totalBudget - projectStats.totalSpent) / 1000000).toFixed(1)}M</p>
              </div>
            </div>

            <div style={{ marginTop: '20px' }}>
              <h5>Payment History</h5>
              <table className="payments-table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Project</th>
                    <th>Amount</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {mockPayments.map(payment => (
                    <tr key={payment.id}>
                      <td>{payment.date}</td>
                      <td>{mockProjects.find(p => p.id === payment.projectId)?.name}</td>
                      <td>PKR {(payment.amount / 1000000).toFixed(2)}M</td>
                      <td><span className={`payment-status status-${payment.status.toLowerCase()}`}>{payment.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div style={{ marginTop: '16px', display: 'flex', gap: '8px' }}>
              <button className="report-btn" onClick={() => handleDownloadReport('PDF')}>📥 Export PDF</button>
              <button className="report-btn" onClick={() => handleDownloadReport('Excel')}>📊 Export Excel</button>
            </div>
          </section>

          {/* Progress Visualization */}
          <section className="card section-card">
            <h3 className="section-title">📊 Progress Visualization</h3>
            <div className="charts-container">
              <div className="chart-wrapper">
                <h5>Project Completion Status</h5>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={projectProgressData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                    <XAxis dataKey="name" stroke="#888" />
                    <YAxis stroke="#888" />
                    <Tooltip />
                    <Bar dataKey="progress" fill="#1e90ff" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="chart-wrapper">
                <h5>Budget Utilization</h5>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={budgetData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                    <XAxis dataKey="name" stroke="#888" />
                    <YAxis stroke="#888" />
                    <Tooltip formatter={(value) => `PKR ${(value / 1000000).toFixed(1)}M`} />
                    <Legend />
                    <Bar dataKey="used" stackId="a" fill="#00d4ff" name="Spent" />
                    <Bar dataKey="total" stackId="a" fill="#1e90ff" name="Total Budget" />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="chart-wrapper">
                <h5>Tasks Timeline</h5>
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={timelineData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                    <XAxis dataKey="month" stroke="#888" />
                    <YAxis stroke="#888" />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="completed" stroke="#00ff88" strokeWidth={2} name="Completed" />
                    <Line type="monotone" dataKey="pending" stroke="#ffa500" strokeWidth={2} name="Pending" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </section>
        </div>

        {/* Right Column */}
        <div className="grid-right">
          {/* Notifications & Alerts */}
          <section className="card section-card">
            <h3 className="section-title">🔔 Notifications & Alerts</h3>
            <div className="notifications-list">
              {mockNotifications.map(notif => (
                <div key={notif.id} className={`notification-item notification-${notif.type}`}>
                  <span className="notif-icon">{notif.icon}</span>
                  <div className="notif-content">
                    <p>{notif.message}</p>
                    <span className="notif-time">{notif.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Communication & Feedback */}
          <section className="card section-card">
            <h3 className="section-title">💬 Communication</h3>
            <div className="communication-section">
              <div className="chat-box">
                <div className="chat-messages">
                  {messages.map((msg, idx) => (
                    <div key={idx} className={`message ${msg.author === client.contactPerson ? 'sent' : 'received'}`}>
                      <span className="message-author">{msg.author}</span>
                      <p>{msg.text}</p>
                      <span className="message-time">{msg.time}</span>
                    </div>
                  ))}
                </div>
                <div className="message-input-group">
                  <input
                    type="text"
                    placeholder="Message Project Manager..."
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  />
                  <button onClick={handleSendMessage}>Send</button>
                </div>
              </div>

              <div style={{ marginTop: '16px' }}>
                <label>Leave Feedback:</label>
                <textarea
                  placeholder="Share your feedback or concerns..."
                  value={feedbackText}
                  onChange={(e) => setFeedbackText(e.target.value)}
                  rows="3"
                ></textarea>
                <button className="feedback-btn" onClick={handleSubmitFeedback}>Submit Feedback</button>
              </div>
            </div>
          </section>

          {/* Calendar & Schedule */}
          <section className="card section-card">
            <h3 className="section-title">📅 Calendar & Schedule</h3>
            <div className="calendar-section">
              <div className="schedule-list">
                <div className="schedule-item">
                  <span>🚗 Site Visit</span>
                  <p>Today at 2:00 PM - Commercial Complex</p>
                </div>
                <div className="schedule-item">
                  <span>📊 Status Meeting</span>
                  <p>Tomorrow at 10:00 AM - Virtual</p>
                </div>
                <div className="schedule-item">
                  <span>💰 Payment Due</span>
                  <p>2026-01-20 - PKR 500,000</p>
                </div>
                <div className="schedule-item">
                  <span>🎯 Milestone</span>
                  <p>2026-01-31 - Structural Frame Complete</p>
                </div>
              </div>
            </div>
          </section>

          {/* Documents & Resources */}
          <section className="card section-card">
            <h3 className="section-title">📄 Documents & Resources</h3>
            <div className="documents-section">
              <div className="doc-category">
                <h5>📋 Project Plans</h5>
                <ul>
                  <li><a href="#" onClick={(e) => { e.preventDefault(); handleDownloadDocument('Layout Plan.pdf'); }}>Layout Plan.pdf</a></li>
                  <li><a href="#" onClick={(e) => { e.preventDefault(); handleDownloadDocument('Technical Specs.pdf'); }}>Technical Specs.pdf</a></li>
                </ul>
              </div>
              <div className="doc-category">
                <h5>📜 Contracts</h5>
                <ul>
                  <li><a href="#" onClick={(e) => { e.preventDefault(); handleDownloadDocument('Agreement.pdf'); }}>Agreement.pdf</a></li>
                  <li><a href="#" onClick={(e) => { e.preventDefault(); handleDownloadDocument('Terms & Conditions.pdf'); }}>Terms & Conditions.pdf</a></li>
                </ul>
              </div>
              <div className="doc-category">
                <h5>🔒 Certificates</h5>
                <ul>
                  <li><a href="#" onClick={(e) => { e.preventDefault(); handleDownloadDocument('Safety Certificate.pdf'); }}>Safety Certificate.pdf</a></li>
                  <li><a href="#" onClick={(e) => { e.preventDefault(); handleDownloadDocument('Insurance Certificate.pdf'); }}>Insurance Certificate.pdf</a></li>
                </ul>
              </div>
            </div>
          </section>
        </div>
      </section>

      {/* Bottom Sections */}
      <section className="dashboard-grid full-width">
        <div className="grid-full">
          {/* Profile & Settings */}
          <section className="card section-card">
            <h3 className="section-title">👤 Profile & Settings</h3>
            <div className="profile-section">
              <div className="profile-card">
                <span className="profile-avatar">{client.avatar}</span>
                <div className="profile-info">
                  <h4>{client.name}</h4>
                  <p>{client.contactPerson}</p>
                  <p className="profile-email">{client.email}</p>
                </div>
              </div>

              <div className="profile-form">
                <h5>Edit Profile</h5>
                <input
                  type="text"
                  placeholder="Company Name"
                  value={profileForm.name}
                  onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                />
                <input
                  type="email"
                  placeholder="Email"
                  value={profileForm.email}
                  onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                />
                <input
                  type="text"
                  placeholder="Phone"
                  value={profileForm.phone}
                  onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                />
                <button className="save-btn" onClick={handleSaveProfile}>Save Changes</button>
              </div>

              <div className="notification-prefs">
                <h5>Notification Preferences</h5>
                <label>
                  <input type="checkbox" checked={notificationPrefs.email} onChange={(e) => setNotificationPrefs({ ...notificationPrefs, email: e.target.checked })} />
                  Email Notifications
                </label>
                <label>
                  <input type="checkbox" checked={notificationPrefs.sms} onChange={(e) => setNotificationPrefs({ ...notificationPrefs, sms: e.target.checked })} />
                  SMS Alerts
                </label>
                <label>
                  <input type="checkbox" checked={notificationPrefs.milestones} onChange={(e) => setNotificationPrefs({ ...notificationPrefs, milestones: e.target.checked })} />
                  Milestone Updates
                </label>
                <label>
                  <input type="checkbox" checked={notificationPrefs.payments} onChange={(e) => setNotificationPrefs({ ...notificationPrefs, payments: e.target.checked })} />
                  Payment Reminders
                </label>
                <label>
                  <input type="checkbox" checked={notificationPrefs.updates} onChange={(e) => setNotificationPrefs({ ...notificationPrefs, updates: e.target.checked })} />
                  Project Updates
                </label>
                <button className="save-btn" onClick={handleSaveNotificationPrefs}>Save Preferences</button>
              </div>
            </div>
          </section>

          {/* Help & Support */}
          <section className="card section-card">
            <h3 className="section-title">🆘 Help & Support</h3>
            <div className="help-section">
              <div className="faq-section">
                <h5>Frequently Asked Questions</h5>
                <ul className="faq-list">
                  <li><strong>How do I track project progress?</strong> - Navigate to Project Details section to view real-time progress updates.</li>
                  <li><strong>When will I receive milestone updates?</strong> - Notifications are sent automatically based on your preferences.</li>
                  <li><strong>How can I request approval?</strong> - Click the "Request Approval" button on any project to submit requests.</li>
                  <li><strong>Where can I download project documents?</strong> - Documents are available in the Documents & Resources section.</li>
                </ul>
              </div>

              <div className="support-form-section">
                <h5>Contact Support</h5>
                <input
                  type="text"
                  placeholder="Subject"
                  value={supportForm.subject}
                  onChange={(e) => setSupportForm({ ...supportForm, subject: e.target.value })}
                />
                <select value={supportForm.type} onChange={(e) => setSupportForm({ ...supportForm, type: e.target.value })}>
                  <option>General Inquiry</option>
                  <option>Technical Issue</option>
                  <option>Billing Question</option>
                  <option>Complaint</option>
                  <option>Other</option>
                </select>
                <textarea
                  placeholder="Describe your issue..."
                  rows="3"
                  value={supportForm.message}
                  onChange={(e) => setSupportForm({ ...supportForm, message: e.target.value })}
                ></textarea>
                <button className="submit-support-btn" onClick={handleSubmitSupport}>Submit Ticket</button>
              </div>

              <div className="support-links">
                <a href="#guide" onClick={(e) => { e.preventDefault(); handleOpenUserGuide(); }}>📖 User Guide</a>
                <a href="#contact" onClick={(e) => { e.preventDefault(); handleContactProjectManager(); }}>📞 Contact Project Manager</a>
                <a href="#faq" onClick={(e) => { e.preventDefault(); handleMoreFAQs(); }}>❓ More FAQs</a>
              </div>
            </div>
          </section>
        </div>
      </section>

      {/* Footer */}
      <footer className="dashboard-footer">
        <p>&copy; 2026 BuildBoard - Client Dashboard. All rights reserved.</p>
        <p>Version 1.0 | Last Updated: {currentTime.toLocaleDateString()}</p>
      </footer>
    </div>
  );
};

export default ClientDashboard;
