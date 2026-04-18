import React, { useState, useEffect } from 'react';
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import '../../styles/AdminDashboard.css';

// Mock Data
const mockAdmin = {
  id: 'ADM-001',
  name: 'Tayyaba Amjad',
  role: 'System Administrator',
  email: 'tayyaba.amjad@buildboard.com',
  phone: '+92-300-1234567',
  avatar: '👨‍💼',
  department: 'IT Administration',
  joinDate: '2020-01-15',
};

const mockUsers = [
  { id: 'USR-001', name: 'Sarah Khan', email: 'sarah.khan@buildboard.com', role: 'Manager', status: 'Active', lastLogin: '2026-01-10' },
  { id: 'USR-002', name: 'Amema Ahmad', email: 'amema.ahmad@buildboard.com', role: 'Engineer', status: 'Active', lastLogin: '2026-01-09' },
  { id: 'USR-003', name: 'Aisha Asghar', email: 'aisha.asghar@buildboard.com', role: 'Engineer', status: 'Inactive', lastLogin: '2025-12-15' },
  { id: 'USR-004', name: 'Ahmad Construction Ltd', email: 'contact@ahmadconstruction.com', role: 'Client', status: 'Active', lastLogin: '2026-01-08' },
  { id: 'USR-005', name: 'Zobia Fatima', email: 'zobia.fatima@buildboard.com', role: 'Manager', status: 'Active', lastLogin: '2026-01-10' },
];

const mockProjects = [
  { id: 'PRJ-001', name: 'High-Rise Commercial Complex', manager: 'Sarah Khan', status: 'In Progress', progress: 35, budget: 50000000 },
  { id: 'PRJ-002', name: 'Residential Township Phase-2', manager: 'Zobia Fatima', status: 'Planning', progress: 10, budget: 85000000 },
  { id: 'PRJ-003', name: 'Highway Expansion Project', manager: 'Aisha Asghar', status: 'Completed', progress: 100, budget: 120000000 },
];

const mockLogs = [
  { id: 'LOG-001', user: 'Sarah Khan', action: 'Updated project PRJ-001', timestamp: '2026-01-10 14:30', type: 'Project' },
  { id: 'LOG-002', user: 'Amema Ahmad', action: 'Logged in', timestamp: '2026-01-10 09:15', type: 'Login' },
  { id: 'LOG-003', user: 'System', action: 'Backup completed', timestamp: '2026-01-09 23:00', type: 'System' },
];

const mockTickets = [
  { id: 'TIC-001', user: 'Ahmad Construction Ltd', subject: 'Login issues', status: 'Open', priority: 'High', created: '2026-01-09' },
  { id: 'TIC-002', user: 'Rajesh Kumar', subject: 'Feature request', status: 'In Review', priority: 'Medium', created: '2026-01-08' },
];

const userRoleData = [
  { name: 'Admins', value: 2 },
  { name: 'Managers', value: 3 },
  { name: 'Engineers', value: 5 },
  { name: 'Clients', value: 8 },
];

const systemUsageData = [
  { month: 'Jul 2025', users: 12, projects: 8, tickets: 5 },
  { month: 'Aug 2025', users: 15, projects: 10, tickets: 7 },
  { month: 'Sep 2025', users: 18, projects: 12, tickets: 4 },
  { month: 'Oct 2025', users: 20, projects: 15, tickets: 8 },
  { month: 'Nov 2025', users: 22, projects: 18, tickets: 6 },
  { month: 'Dec 2025', users: 25, projects: 20, tickets: 9 },
];

const COLORS = ['#1e90ff', '#4169e1', '#00d4ff', '#0000ff'];

const AdminDashboard = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [darkMode, setDarkMode] = useState(true);
  const [selectedUser, setSelectedUser] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [userForm, setUserForm] = useState({ name: '', email: '', role: 'Engineer', status: 'Active' });
  const [projectForm, setProjectForm] = useState({ name: '', manager: '', status: 'Planning', budget: '' });
  const [notificationPrefs, setNotificationPrefs] = useState({
    email: true,
    sms: true,
    alerts: true,
    maintenance: true,
  });
  const [supportForm, setSupportForm] = useState({
    subject: '',
    message: '',
    type: 'General Inquiry',
  });

  // Update time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Calculate Statistics
  const systemStats = {
    totalUsers: mockUsers.length,
    activeUsers: mockUsers.filter(u => u.status === 'Active').length,
    totalProjects: mockProjects.length,
    activeProjects: mockProjects.filter(p => p.status === 'In Progress').length,
    completedProjects: mockProjects.filter(p => p.status === 'Completed').length,
    systemAlerts: 3,
    pendingApprovals: mockTickets.filter(t => t.status === 'Open').length,
  };

  // Handlers
  const handleCreateUser = () => {
    alert(`User created: ${userForm.name} (${userForm.role})`);
    setUserForm({ name: '', email: '', role: 'Engineer', status: 'Active' });
  };

  const handleUpdateUser = (userId) => {
    alert(`User ${userId} updated`);
  };

  const handleDeleteUser = (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      alert(`User ${userId} deleted`);
    }
  };

  const handleCreateProject = () => {
    alert(`Project created: ${projectForm.name}`);
    setProjectForm({ name: '', manager: '', status: 'Planning', budget: '' });
  };

  const handleUpdateProject = (projectId) => {
    alert(`Project ${projectId} updated`);
  };

  const handleSaveNotificationPrefs = () => {
    alert('Notification preferences saved!');
  };

  const handleSubmitSupport = () => {
    if (supportForm.subject && supportForm.message) {
      alert(`Support ticket submitted!\nTicket ID: SUP-${Math.random().toString(36).substr(2, 9).toUpperCase()}`);
      setSupportForm({ subject: '', message: '', type: 'General Inquiry' });
    }
  };

  const handleDownloadReport = (reportType) => {
    alert(`Exporting ${reportType}...\nDownload will start in a moment!`);
  };

  const handleOpenUserGuide = () => {
    alert('Opening Admin User Guide...');
  };

  const handleContactSupport = () => {
    alert('Contact information loaded.');
  };

  const handleMoreFAQs = () => {
    alert('More FAQs loading...');
  };

  const handleSendAnnouncement = () => {
    alert('Announcement sent successfully to all users!');
  };

  return (
    <div className={`admin-dashboard ${darkMode ? 'dark-mode' : 'light-mode'}`}>
      {/* Header Section */}
      <header className="dashboard-header">
        <div className="header-left">
          <div className="logo-section">
            <span className="logo">🏗️</span>
            <h1>BuildBoard - Admin Dashboard</h1>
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
          <div className="admin-greeting">
            <h2>Welcome, {mockAdmin.name}!</h2>
            <p className="role-subtitle">System Administrator - {mockAdmin.department}</p>
            <p className="system-message">
              System is running normally. {systemStats.activeUsers} active users, {systemStats.activeProjects} active projects, {systemStats.pendingApprovals} pending approvals.
            </p>
          </div>
          <div className="admin-avatar">
            <span className="avatar-emoji">{mockAdmin.avatar}</span>
          </div>
        </div>
      </section>

      {/* System Health */}
      <section className="health-section">
        <div className="health-card">
          <span className="health-icon">🟢</span>
          <div>
            <p>System Status: Online</p>
            <p>Uptime: 99.9%</p>
          </div>
        </div>
        <div className="health-card">
          <span className="health-icon">⚠️</span>
          <div>
            <p>Alerts: {systemStats.systemAlerts}</p>
            <p>Critical: 0</p>
          </div>
        </div>
        <div className="health-card">
          <span className="health-icon">🔒</span>
          <div>
            <p>Security: Secure</p>
            <p>Last Scan: Today</p>
          </div>
        </div>
      </section>

      {/* Summary Cards */}
      <section className="summary-cards">
        <div className="card metric-card">
          <div className="metric-icon">👥</div>
          <div className="metric-content">
            <p className="metric-label">Total Users</p>
            <p className="metric-value">{systemStats.totalUsers}</p>
          </div>
        </div>
        <div className="card metric-card">
          <div className="metric-icon">📊</div>
          <div className="metric-content">
            <p className="metric-label">Total Projects</p>
            <p className="metric-value">{systemStats.totalProjects}</p>
          </div>
        </div>
        <div className="card metric-card">
          <div className="metric-icon">⚙️</div>
          <div className="metric-content">
            <p className="metric-label">Active Projects</p>
            <p className="metric-value">{systemStats.activeProjects}</p>
          </div>
        </div>
        <div className="card metric-card">
          <div className="metric-icon">✅</div>
          <div className="metric-content">
            <p className="metric-label">Completed</p>
            <p className="metric-value">{systemStats.completedProjects}</p>
          </div>
        </div>
        <div className="card metric-card">
          <div className="metric-icon">🚨</div>
          <div className="metric-content">
            <p className="metric-label">System Alerts</p>
            <p className="metric-value">{systemStats.systemAlerts}</p>
          </div>
        </div>
        <div className="card metric-card">
          <div className="metric-icon">📋</div>
          <div className="metric-content">
            <p className="metric-label">Pending Approvals</p>
            <p className="metric-value">{systemStats.pendingApprovals}</p>
          </div>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="dashboard-grid">
        {/* Left Column */}
        <div className="grid-left">
          {/* User Management */}
          <section className="card section-card">
            <h3 className="section-title">👥 User Management</h3>
            <div className="user-management">
              <div className="create-user-form">
                <h5>Create New User</h5>
                <input
                  type="text"
                  placeholder="Name"
                  value={userForm.name}
                  onChange={(e) => setUserForm({ ...userForm, name: e.target.value })}
                />
                <input
                  type="email"
                  placeholder="Email"
                  value={userForm.email}
                  onChange={(e) => setUserForm({ ...userForm, email: e.target.value })}
                />
                <select value={userForm.role} onChange={(e) => setUserForm({ ...userForm, role: e.target.value })}>
                  <option>Admin</option>
                  <option>Manager</option>
                  <option>Engineer</option>
                  <option>Client</option>
                </select>
                <button className="create-btn" onClick={handleCreateUser}>Create User</button>
              </div>

              <div className="users-table">
                <h5>Users List</h5>
                <table>
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Role</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockUsers.map(user => (
                      <tr key={user.id}>
                        <td>{user.name}</td>
                        <td>{user.email}</td>
                        <td><span className={`role-badge role-${user.role.toLowerCase()}`}>{user.role}</span></td>
                        <td><span className={`status-badge status-${user.status.toLowerCase()}`}>{user.status}</span></td>
                        <td>
                          <button onClick={() => handleUpdateUser(user.id)}>Edit</button>
                          <button onClick={() => handleDeleteUser(user.id)}>Delete</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* Project Oversight */}
          <section className="card section-card">
            <h3 className="section-title">📋 Project Oversight</h3>
            <div className="project-oversight">
              <div className="create-project-form">
                <h5>Create New Project</h5>
                <input
                  type="text"
                  placeholder="Project Name"
                  value={projectForm.name}
                  onChange={(e) => setProjectForm({ ...projectForm, name: e.target.value })}
                />
                <input
                  type="text"
                  placeholder="Manager"
                  value={projectForm.manager}
                  onChange={(e) => setProjectForm({ ...projectForm, manager: e.target.value })}
                />
                <input
                  type="number"
                  placeholder="Budget"
                  value={projectForm.budget}
                  onChange={(e) => setProjectForm({ ...projectForm, budget: e.target.value })}
                />
                <button className="create-btn" onClick={handleCreateProject}>Create Project</button>
              </div>

              <div className="projects-table">
                <h5>Projects List</h5>
                <table>
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Manager</th>
                      <th>Status</th>
                      <th>Progress</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockProjects.map(project => (
                      <tr key={project.id}>
                        <td>{project.name}</td>
                        <td>{project.manager}</td>
                        <td><span className={`status-badge status-${project.status.toLowerCase().replace(' ', '-')}`}>{project.status}</span></td>
                        <td>{project.progress}%</td>
                        <td>
                          <button onClick={() => handleUpdateProject(project.id)}>Edit</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* System Monitoring */}
          <section className="card section-card">
            <h3 className="section-title">📊 System Monitoring</h3>
            <div className="system-monitoring">
              <div className="logs-table">
                <h5>Activity Logs</h5>
                <table>
                  <thead>
                    <tr>
                      <th>User</th>
                      <th>Action</th>
                      <th>Timestamp</th>
                      <th>Type</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockLogs.map(log => (
                      <tr key={log.id}>
                        <td>{log.user}</td>
                        <td>{log.action}</td>
                        <td>{log.timestamp}</td>
                        <td><span className={`type-badge type-${log.type.toLowerCase()}`}>{log.type}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* Reports & Analytics */}
          <section className="card section-card">
            <h3 className="section-title">📈 Reports & Analytics</h3>
            <div className="reports-analytics">
              <div className="chart-wrapper">
                <h5>User Roles Distribution</h5>
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie
                      data={userRoleData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {userRoleData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              <div className="chart-wrapper">
                <h5>System Usage Trends</h5>
                <ResponsiveContainer width="100%" height={200}>
                  <LineChart data={systemUsageData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                    <XAxis dataKey="month" stroke="#888" />
                    <YAxis stroke="#888" />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="users" stroke="#1e90ff" strokeWidth={2} name="Users" />
                    <Line type="monotone" dataKey="projects" stroke="#00d4ff" strokeWidth={2} name="Projects" />
                    <Line type="monotone" dataKey="tickets" stroke="#4169e1" strokeWidth={2} name="Tickets" />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <div style={{ marginTop: '16px', display: 'flex', gap: '8px' }}>
                <button className="report-btn" onClick={() => handleDownloadReport('System Report PDF')}>📥 Export PDF</button>
                <button className="report-btn" onClick={() => handleDownloadReport('System Report Excel')}>📊 Export Excel</button>
              </div>
            </div>
          </section>
        </div>

        {/* Right Column */}
        <div className="grid-right">
          {/* Support & Issue Handling */}
          <section className="card section-card">
            <h3 className="section-title">🆘 Support & Issues</h3>
            <div className="support-issues">
              <div className="tickets-table">
                <h5>Support Tickets</h5>
                <table>
                  <thead>
                    <tr>
                      <th>User</th>
                      <th>Subject</th>
                      <th>Status</th>
                      <th>Priority</th>
                      <th>Created</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockTickets.map(ticket => (
                      <tr key={ticket.id}>
                        <td>{ticket.user}</td>
                        <td>{ticket.subject}</td>
                        <td><span className={`status-badge status-${ticket.status.toLowerCase()}`}>{ticket.status}</span></td>
                        <td><span className={`priority-badge priority-${ticket.priority.toLowerCase()}`}>{ticket.priority}</span></td>
                        <td>{ticket.created}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* Security Management */}
          <section className="card section-card">
            <h3 className="section-title">🔒 Security Management</h3>
            <div className="security-management">
              <div className="security-settings">
                <h5>Security Settings</h5>
                <label>
                  <input type="checkbox" defaultChecked />
                  Two-Factor Authentication
                </label>
                <label>
                  <input type="checkbox" defaultChecked />
                  Session Management
                </label>
                <label>
                  <input type="checkbox" />
                  IP Restrictions
                </label>
                <label>
                  <input type="checkbox" defaultChecked />
                  Data Privacy Controls
                </label>
              </div>
            </div>
          </section>

          {/* Notifications & Announcements */}
          <section className="card section-card">
            <h3 className="section-title">📢 Notifications</h3>
            <div className="notifications-announcements">
              <div className="announcement-form">
                <h5>Send Announcement</h5>
                <input type="text" placeholder="Subject" />
                <textarea placeholder="Message" rows="3"></textarea>
                <button className="send-btn" onClick={handleSendAnnouncement}>Send Announcement</button>
              </div>
            </div>
          </section>

          {/* Profile & Settings */}
          <section className="card section-card">
            <h3 className="section-title">👤 Profile & Settings</h3>
            <div className="profile-settings">
              <div className="profile-card">
                <span className="profile-avatar">{mockAdmin.avatar}</span>
                <div className="profile-info">
                  <h4>{mockAdmin.name}</h4>
                  <p>{mockAdmin.role}</p>
                  <p className="profile-email">{mockAdmin.email}</p>
                </div>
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
                  <input type="checkbox" checked={notificationPrefs.alerts} onChange={(e) => setNotificationPrefs({ ...notificationPrefs, alerts: e.target.checked })} />
                  System Alerts
                </label>
                <label>
                  <input type="checkbox" checked={notificationPrefs.maintenance} onChange={(e) => setNotificationPrefs({ ...notificationPrefs, maintenance: e.target.checked })} />
                  Maintenance Notices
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
                  <li><strong>How do I manage users?</strong> - Use the User Management section to create, update, or delete users.</li>
                  <li><strong>How to monitor system health?</strong> - Check the System Monitoring section for logs and performance metrics.</li>
                  <li><strong>Security settings?</strong> - Configure security options in the Security Management section.</li>
                  <li><strong>Reports generation?</strong> - Use the Reports & Analytics section to export system reports.</li>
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
                  <option>Feature Request</option>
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
                <a href="#contact" onClick={(e) => { e.preventDefault(); handleContactSupport(); }}>📞 Contact Support</a>
                <a href="#faq" onClick={(e) => { e.preventDefault(); handleMoreFAQs(); }}>❓ More FAQs</a>
              </div>
            </div>
          </section>
        </div>
      </section>

      {/* Footer */}
      <footer className="dashboard-footer">
        <p>&copy; 2026 BuildBoard - Admin Dashboard. All rights reserved.</p>
        <p>Version 1.0 | Last Updated: {currentTime.toLocaleDateString()}</p>
      </footer>
    </div>
  );
};

export default AdminDashboard;
