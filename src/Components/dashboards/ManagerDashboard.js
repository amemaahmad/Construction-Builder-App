import React, { useState, useEffect } from 'react';
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import '../../styles/ManagerDashboard.css';

// Mock Data
const mockManager = {
  id: 'MGR-001',
  name: 'Sarah Khan',
  role: 'Project Manager',
  email: 'sarah.khan@buildboard.com',
  phone: '+92-300-1234567',
  avatar: '👩‍💼',
  department: 'Construction Management',
  joinDate: '2020-05-15',
};

const mockProjects = [
  {
    id: 'PRJ-001',
    name: 'High-Rise Commercial Complex',
    location: 'Downtown Business District, Karachi',
    client: 'ABC Developers Ltd',
    clientContact: '+92-321-9876543',
    status: 'In Progress',
    priority: 'High',
    startDate: '2025-06-01',
    endDate: '2027-12-31',
    progress: 35,
    budget: 50000000,
    spent: 17500000,
    teamMembers: ['Amema Ahmad', 'Tayyaba Amjad', 'Fatima Ali'],
    milestones: [
      { name: 'Foundation Complete', date: '2025-12-15', completed: true },
      { name: 'Structural Frame', date: '2026-06-30', completed: false },
      { name: 'Interior Work', date: '2027-06-30', completed: false },
    ],
    tasks: [
      { id: 'T1', name: 'Foundation Inspection', assignedTo: 'Amema Ahmad', status: 'Completed', deadline: '2025-12-15' },
      { id: 'T2', name: 'Steel Frame Assembly', assignedTo: 'Rajesh Kumar', status: 'In Progress', deadline: '2026-06-30' },
      { id: 'T3', name: 'Electrical Wiring', assignedTo: 'Fatima Ali', status: 'Not Started', deadline: '2026-07-01' },
    ],
    issues: [
      { id: 'ISS-001', description: 'Material delay', risk: 'Medium', status: 'Open', assignedTo: 'Amema Ahmad' },
    ],
  },
  {
    id: 'PRJ-002',
    name: 'Residential Township Phase-2',
    location: 'Suburban Area, Lahore',
    client: 'XYZ Builders',
    clientContact: '+92-322-8765432',
    status: 'Planning',
    priority: 'Medium',
    startDate: '2026-02-01',
    endDate: '2028-06-30',
    progress: 10,
    budget: 85000000,
    spent: 8500000,
    teamMembers: ['Tayyaba Amjad', 'Amema Ahmad', 'Sara Khan'],
    milestones: [
      { name: 'Land Preparation', date: '2026-03-30', completed: false },
      { name: 'Infrastructure', date: '2026-12-31', completed: false },
    ],
    tasks: [
      { id: 'T4', name: 'Site Survey', assignedTo: 'Khuram Shah', status: 'In Progress', deadline: '2026-03-30' },
    ],
    issues: [],
  },
  {
    id: 'PRJ-003',
    name: 'Highway Expansion Project',
    location: '50km Highway Route, Islamabad',
    client: 'Government Infrastructure Dept',
    clientContact: '+92-51-1234567',
    status: 'Completed',
    priority: 'High',
    startDate: '2024-09-01',
    endDate: '2025-12-31',
    progress: 100,
    budget: 120000000,
    spent: 120000000,
    teamMembers: ['Aisha Asghar', 'bismah', 'Ali Khan'],
    milestones: [
      { name: 'Survey Complete', date: '2024-11-30', completed: true },
      { name: 'First 20km', date: '2025-09-30', completed: true },
    ],
    tasks: [
      { id: 'T5', name: 'Final Inspection', assignedTo: 'bismah', status: 'Completed', deadline: '2025-12-31' },
    ],
    issues: [],
  },
];

const mockTasks = [
  { id: 'T1', project: 'PRJ-001', name: 'Foundation Inspection', assignedTo: 'Amema Ahmad', status: 'Completed', deadline: '2025-12-15' },
  { id: 'T2', project: 'PRJ-001', name: 'Steel Frame Assembly', assignedTo: 'Tayyaba Amjad', status: 'In Progress', deadline: '2026-06-30' },
  { id: 'T3', project: 'PRJ-001', name: 'Electrical Wiring', assignedTo: 'Fatima Ali', status: 'Not Started', deadline: '2026-07-01' },
  { id: 'T4', project: 'PRJ-002', name: 'Site Survey', assignedTo: 'Khuram Shah', status: 'In Progress', deadline: '2026-03-30' },
  { id: 'T5', project: 'PRJ-003', name: 'Final Inspection', assignedTo: 'bismah', status: 'Completed', deadline: '2025-12-31' },
];

const mockIssues = [
  { id: 'ISS-001', project: 'PRJ-001', description: 'Material delay for steel beams', risk: 'Medium', status: 'Open', assignedTo: 'Amema Ahmad' },
  { id: 'ISS-002', project: 'PRJ-002', description: 'Weather delay in land preparation', risk: 'Low', status: 'In Review', assignedTo: 'Khuram Shah' },
];

const mockApprovals = [
  { id: 'APP-001', project: 'PRJ-001', type: 'Design Approval', client: 'ABC Developers Ltd', status: 'Pending', date: '2026-01-10' },
  { id: 'APP-002', project: 'PRJ-002', type: 'Budget Approval', client: 'XYZ Builders', status: 'Approved', date: '2026-01-05' },
];

const mockNotifications = [
  { id: 1, type: 'delay', message: 'PRJ-001: Steel Frame Assembly delayed by 5 days', icon: '⏰', priority: 'High' },
  { id: 2, type: 'budget', message: 'PRJ-002: Budget utilization at 85%', icon: '💰', priority: 'Medium' },
  { id: 3, type: 'approval', message: 'Client approval pending for PRJ-001 design', icon: '📋', priority: 'High' },
];

const mockMessages = [
  { from: 'Amema Ahmad', text: 'Foundation inspection completed successfully.', time: '09:30 AM' },
  { from: 'You', text: 'Great! Proceed with next phase.', time: '10:15 AM' },
];

const projectProgressData = [
  { name: 'Commercial Complex', progress: 35 },
  { name: 'Residential Township', progress: 10 },
  { name: 'Highway Project', progress: 100 },
];

const budgetBreakdownData = [
  { name: 'Labor', value: 40 },
  { name: 'Materials', value: 35 },
  { name: 'Equipment', value: 25 },
];

const COLORS = ['#1e90ff', '#00d4ff', '#00ff88'];

const ManagerDashboard = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [darkMode, setDarkMode] = useState(true);
  const [selectedProject, setSelectedProject] = useState(mockProjects[0]);
  const [expandedProjectId, setExpandedProjectId] = useState(mockProjects[0].id);
  const [messageText, setMessageText] = useState('');

  // Group related state
  const [updates, setUpdates] = useState({
    tasks: {},
    issues: {},
    approvals: {}
  });

  const [forms, setForms] = useState({
    profile: {
      name: mockManager.name,
      email: mockManager.email,
      phone: mockManager.phone,
    },
    notifications: {
      email: true,
      sms: true,
      delays: true,
      budgets: true,
      approvals: true,
    },
    support: {
      subject: '',
      message: '',
      type: 'General Inquiry',
    }
  });

  // Update time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Calculate Statistics
  const totalBudget = mockProjects.reduce((sum, p) => sum + p.budget, 0);
  const totalSpent = mockProjects.reduce((sum, p) => sum + p.spent, 0);
  const remainingBudget = totalBudget - totalSpent;

  const projectStats = {
    total: mockProjects.length,
    inProgress: mockProjects.filter(p => p.status === 'In Progress').length,
    completed: mockProjects.filter(p => p.status === 'Completed').length,
    delayed: mockProjects.filter(p => p.status === 'Delayed').length,
    pendingApprovals: mockApprovals.filter(a => a.status === 'Pending').length,
    criticalIssues: mockIssues.filter(i => i.risk === 'High').length,
  };

  // Handlers
  const handleSendMessage = () => {
    if (messageText.trim()) {
      alert('Message sent to team!');
      setMessageText('');
    }
  };

  const handleUpdateTask = (taskId, newStatus) => {
    setUpdates(prev => ({ ...prev, tasks: { ...prev.tasks, [taskId]: newStatus } }));
    alert(`Task ${taskId} updated to ${newStatus}`);
  };

  const handleUpdateIssue = (issueId, newStatus) => {
    setUpdates(prev => ({ ...prev, issues: { ...prev.issues, [issueId]: newStatus } }));
    alert(`Issue ${issueId} updated to ${newStatus}`);
  };

  const handleUpdateApproval = (approvalId, newStatus) => {
    setUpdates(prev => ({ ...prev, approvals: { ...prev.approvals, [approvalId]: newStatus } }));
    alert(`Approval ${approvalId} updated to ${newStatus}`);
  };

  const handleSaveProfile = () => {
    if (forms.profile.name && forms.profile.email) {
      alert('Profile updated successfully!');
    }
  };

  const handleSaveNotificationPrefs = () => {
    alert('Notification preferences saved!');
  };

  const handleSubmitSupport = () => {
    if (forms.support.subject && forms.support.message) {
      alert(`Support ticket submitted!\nTicket ID: SUP-${Math.random().toString(36).substr(2, 9).toUpperCase()}`);
      setForms(prev => ({ ...prev, support: { subject: '', message: '', type: 'General Inquiry' } }));
    }
  };

  const handleDownloadReport = (reportType) => {
    alert(`Exporting ${reportType}...\nDownload will start in a moment!`);
  };

  const handleOpenUserGuide = () => {
    alert('Opening User Guide...');
  };

  const handleContactAdmin = () => {
    alert('Contact information loaded.');
  };

  const handleMoreFAQs = () => {
    alert('More FAQs loading...');
  };

  return (
    <div className={`manager-dashboard ${darkMode ? 'dark-mode' : 'light-mode'}`}>
      {/* Header Section */}
      <header className="dashboard-header">
        <div className="header-left">
          <div className="logo-section">
            <span className="logo">🏗️</span>
            <h1>BuildBoard - Manager Dashboard</h1>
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
          <div className="manager-greeting">
            <h2>Welcome, {mockManager.name}!</h2>
            <p className="role-subtitle">Project Manager - {mockManager.department}</p>
            <p className="system-message">
              You have {projectStats.inProgress} projects in progress, {projectStats.pendingApprovals} pending approvals, and {projectStats.criticalIssues} critical issues.
            </p>
          </div>
          <div className="manager-avatar">
            <span className="avatar-emoji">{mockManager.avatar}</span>
          </div>
        </div>
      </section>

      {/* Quick Alerts */}
      <section className="alerts-section">
        <div className="alert-card">
          <span className="alert-icon">⏰</span>
          <div>
            <p>Delays: {projectStats.delayed} projects</p>
          </div>
        </div>
        <div className="alert-card">
          <span className="alert-icon">📋</span>
          <div>
            <p>Pending Approvals: {projectStats.pendingApprovals}</p>
          </div>
        </div>
        <div className="alert-card">
          <span className="alert-icon">⚠️</span>
          <div>
            <p>Budget Risks: 2 projects over 80%</p>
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
          <div className="metric-icon">⏰</div>
          <div className="metric-content">
            <p className="metric-label">Delayed</p>
            <p className="metric-value">{projectStats.delayed}</p>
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
          <div className="metric-icon">⚠️</div>
          <div className="metric-content">
            <p className="metric-label">Critical Issues</p>
            <p className="metric-value">{projectStats.criticalIssues}</p>
          </div>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="dashboard-grid">
        {/* Left Column */}
        <div className="grid-left">
          {/* Project Management */}
          <section className="card section-card">
            <h3 className="section-title">📋 Project Management</h3>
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
                      <p className="project-client">👤 {project.client} - {project.clientContact}</p>
                    </div>
                    <span className={`project-status status-${project.status.toLowerCase().replace(' ', '-')}`}>
                      {project.status}
                    </span>
                  </div>
                  <div className="project-meta">
                    <span>📅 {project.startDate} to {project.endDate}</span>
                    <span>Priority: {project.priority}</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${project.progress}%` }}></div>
                  </div>
                  <p className="progress-text">{project.progress}% Complete</p>
                  <p className="team-members">Team: {project.teamMembers.join(', ')}</p>

                  {expandedProjectId === project.id && (
                    <div className="project-details-expanded">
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
                        <strong>Tasks:</strong>
                        <table className="tasks-table">
                          <thead>
                            <tr>
                              <th>Task</th>
                              <th>Assigned To</th>
                              <th>Status</th>
                              <th>Deadline</th>
                              <th>Actions</th>
                            </tr>
                          </thead>
                          <tbody>
                            {project.tasks.map(task => (
                              <tr key={task.id}>
                                <td>{task.name}</td>
                                <td>{task.assignedTo}</td>
                                <td><span className={`status-badge status-${task.status.toLowerCase().replace(' ', '-')}`}>{task.status}</span></td>
                                <td>{task.deadline}</td>
                                <td>
                                  <select onChange={(e) => handleUpdateTask(task.id, e.target.value)} defaultValue={task.status}>
                                    <option>Not Started</option>
                                    <option>In Progress</option>
                                    <option>Completed</option>
                                  </select>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Budget & Cost Management */}
          <section className="card section-card">
            <h3 className="section-title">💰 Budget & Cost Management</h3>
            <div className="budget-summary">
              <div className="finance-card">
                <p className="label">Total Budget</p>
                <p className="amount">PKR {(totalBudget / 1000000).toFixed(1)}M</p>
              </div>
              <div className="finance-card">
                <p className="label">Utilized</p>
                <p className="amount">PKR {(totalSpent / 1000000).toFixed(1)}M</p>
              </div>
              <div className="finance-card">
                <p className="label">Remaining</p>
                <p className="amount">PKR {(remainingBudget / 1000000).toFixed(1)}M</p>
              </div>
            </div>
            <div className="chart-wrapper">
              <h5>Cost Breakdown</h5>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={budgetBreakdownData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {budgetBreakdownData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div style={{ marginTop: '16px', display: 'flex', gap: '8px' }}>
              <button className="report-btn" onClick={() => handleDownloadReport('Financial Report PDF')}>📥 Export PDF</button>
              <button className="report-btn" onClick={() => handleDownloadReport('Financial Report Excel')}>📊 Export Excel</button>
            </div>
          </section>

          {/* Progress Monitoring */}
          <section className="card section-card">
            <h3 className="section-title">📊 Progress Monitoring</h3>
            <div className="charts-container">
              <div className="chart-wrapper">
                <h5>Project Progress</h5>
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
            </div>
          </section>
        </div>

        {/* Right Column */}
        <div className="grid-right">
          {/* Task & Activity Management */}
          <section className="card section-card">
            <h3 className="section-title">📝 Task Management</h3>
            <div className="tasks-list">
              {mockTasks.map(task => (
                <div key={task.id} className="task-item">
                  <div className="task-header">
                    <h5>{task.name}</h5>
                    <span className={`status-badge status-${task.status.toLowerCase().replace(' ', '-')}`}>{task.status}</span>
                  </div>
                  <p>Project: {task.project}</p>
                  <p>Assigned: {task.assignedTo}</p>
                  <p>Deadline: {task.deadline}</p>
                  <select onChange={(e) => handleUpdateTask(task.id, e.target.value)} defaultValue={task.status}>
                    <option>Not Started</option>
                    <option>In Progress</option>
                    <option>Completed</option>
                  </select>
                </div>
              ))}
            </div>
          </section>

          {/* Issue & Risk Management */}
          <section className="card section-card">
            <h3 className="section-title">⚠️ Issues & Risks</h3>
            <div className="issues-list">
              {mockIssues.map(issue => (
                <div key={issue.id} className="issue-item">
                  <div className="issue-header">
                    <h5>{issue.description}</h5>
                    <span className={`risk-badge risk-${issue.risk.toLowerCase()}`}>{issue.risk}</span>
                  </div>
                  <p>Project: {issue.project}</p>
                  <p>Assigned: {issue.assignedTo}</p>
                  <p>Status: {issue.status}</p>
                  <select onChange={(e) => handleUpdateIssue(issue.id, e.target.value)} defaultValue={issue.status}>
                    <option>Open</option>
                    <option>In Review</option>
                    <option>Resolved</option>
                  </select>
                </div>
              ))}
            </div>
          </section>

          {/* Client Interaction & Approvals */}
          <section className="card section-card">
            <h3 className="section-title">🤝 Client Approvals</h3>
            <div className="approvals-list">
              {mockApprovals.map(approval => (
                <div key={approval.id} className="approval-item">
                  <div className="approval-header">
                    <h5>{approval.type}</h5>
                    <span className={`status-badge status-${approval.status.toLowerCase()}`}>{approval.status}</span>
                  </div>
                  <p>Project: {approval.project}</p>
                  <p>Client: {approval.client}</p>
                  <p>Date: {approval.date}</p>
                  <select onChange={(e) => handleUpdateApproval(approval.id, e.target.value)} defaultValue={approval.status}>
                    <option>Pending</option>
                    <option>Approved</option>
                    <option>Rejected</option>
                  </select>
                </div>
              ))}
            </div>
          </section>

          {/* Notifications & Alerts */}
          <section className="card section-card">
            <h3 className="section-title">🔔 Notifications</h3>
            <div className="notifications-list">
              {mockNotifications.map(notif => (
                <div key={notif.id} className={`notification-item notification-${notif.type}`}>
                  <span className="notif-icon">{notif.icon}</span>
                  <div className="notif-content">
                    <p>{notif.message}</p>
                    <span className="notif-priority">Priority: {notif.priority}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Team Communication */}
          <section className="card section-card">
            <h3 className="section-title">💬 Team Communication</h3>
            <div className="communication-section">
              <div className="chat-box">
                <div className="chat-messages">
                  {mockMessages.map((msg, idx) => (
                    <div key={idx} className={`message ${msg.from === 'You' ? 'sent' : 'received'}`}>
                      <span className="message-author">{msg.from}</span>
                      <p>{msg.text}</p>
                      <span className="message-time">{msg.time}</span>
                    </div>
                  ))}
                </div>
                <div className="message-input-group">
                  <input
                    type="text"
                    placeholder="Message team..."
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  />
                  <button onClick={handleSendMessage}>Send</button>
                </div>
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
                <span className="profile-avatar">{mockManager.avatar}</span>
                <div className="profile-info">
                  <h4>{mockManager.name}</h4>
                  <p>{mockManager.role}</p>
                  <p className="profile-email">{mockManager.email}</p>
                </div>
              </div>

              <div className="profile-form">
                <h5>Edit Profile</h5>
                <input
                  type="text"
                  placeholder="Name"
                  value={forms.profile.name}
                  onChange={(e) => setForms(prev => ({ ...prev, profile: { ...prev.profile, name: e.target.value } }))}
                />
                <input
                  type="email"
                  placeholder="Email"
                  value={forms.profile.email}
                  onChange={(e) => setForms(prev => ({ ...prev, profile: { ...prev.profile, email: e.target.value } }))}
                />
                <input
                  type="text"
                  placeholder="Phone"
                  value={forms.profile.phone}
                  onChange={(e) => setForms(prev => ({ ...prev, profile: { ...prev.profile, phone: e.target.value } }))}
                />
                <button className="save-btn" onClick={handleSaveProfile}>Save Changes</button>
              </div>

              <div className="notification-prefs">
                <h5>Notification Preferences</h5>
                <label>
                  <input type="checkbox" checked={forms.notifications.email} onChange={(e) => setForms(prev => ({ ...prev, notifications: { ...prev.notifications, email: e.target.checked } }))} />
                  Email Notifications
                </label>
                <label>
                  <input type="checkbox" checked={forms.notifications.sms} onChange={(e) => setForms(prev => ({ ...prev, notifications: { ...prev.notifications, sms: e.target.checked } }))} />
                  SMS Alerts
                </label>
                <label>
                  <input type="checkbox" checked={forms.notifications.delays} onChange={(e) => setForms(prev => ({ ...prev, notifications: { ...prev.notifications, delays: e.target.checked } }))} />
                  Delay Alerts
                </label>
                <label>
                  <input type="checkbox" checked={forms.notifications.budgets} onChange={(e) => setForms(prev => ({ ...prev, notifications: { ...prev.notifications, budgets: e.target.checked } }))} />
                  Budget Warnings
                </label>
                <label>
                  <input type="checkbox" checked={forms.notifications.approvals} onChange={(e) => setForms(prev => ({ ...prev, notifications: { ...prev.notifications, approvals: e.target.checked } }))} />
                  Approval Requests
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
                  <li><strong>How do I assign tasks?</strong> - Use the task management section to update assignments.</li>
                  <li><strong>How to handle delays?</strong> - Monitor project progress and update milestones accordingly.</li>
                  <li><strong>Budget tracking?</strong> - View budget utilization in the financial overview.</li>
                  <li><strong>Client approvals?</strong> - Check the approvals section for pending requests.</li>
                </ul>
              </div>

              <div className="support-form-section">
                <h5>Contact Support</h5>
                <input
                  type="text"
                  placeholder="Subject"
                  value={forms.support.subject}
                  onChange={(e) => setForms(prev => ({ ...prev, support: { ...prev.support, subject: e.target.value } }))}
                />
                <select value={forms.support.type} onChange={(e) => setForms(prev => ({ ...prev, support: { ...prev.support, type: e.target.value } }))}>
                  <option>General Inquiry</option>
                  <option>Technical Issue</option>
                  <option>Feature Request</option>
                  <option>Other</option>
                </select>
                <textarea
                  placeholder="Describe your issue..."
                  rows="3"
                  value={forms.support.message}
                  onChange={(e) => setForms(prev => ({ ...prev, support: { ...prev.support, message: e.target.value } }))}
                ></textarea>
                <button className="submit-support-btn" onClick={handleSubmitSupport}>Submit Ticket</button>
              </div>

              <div className="support-links">
                <a href="#guide" onClick={(e) => { e.preventDefault(); handleOpenUserGuide(); }}>📖 User Guide</a>
                <a href="#contact" onClick={(e) => { e.preventDefault(); handleContactAdmin(); }}>📞 Contact Admin</a>
                <a href="#faq" onClick={(e) => { e.preventDefault(); handleMoreFAQs(); }}>❓ More FAQs</a>
              </div>
            </div>
          </section>
        </div>
      </section>

      {/* Footer */}
      <footer className="dashboard-footer">
        <p>&copy; 2026 BuildBoard - Manager Dashboard. All rights reserved.</p>
        <p>Version 1.0 | Last Updated: {currentTime.toLocaleDateString()}</p>
      </footer>
    </div>
  );
};

export default ManagerDashboard;
