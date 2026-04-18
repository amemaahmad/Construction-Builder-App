import React, { useState, useEffect } from 'react';
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import '../../styles/EngineerDashboard.css'; 
// Mock Data
const mockEngineer = {
  id: 'ENG-001',
  name: 'Amema Ahmad',
  role: 'Senior Site Engineer',
  email: 'amemaahmad@buildboard.com',
  phone: '+91-98765-43210',
  avatar: '👷‍♂️',
  skills: ['Project Management', 'AutoCAD', 'Safety Compliance', 'Team Leadership', 'Quality Assurance'],
  joinDate: '2022-03-15',
};

const mockTasks = [
  {
    id: 'TASK-001',
    title: 'Foundation Inspection',
    description: 'Inspect concrete foundation quality',
    priority: 'High',
    status: 'In Progress',
    assignedDate: '2026-01-05',
    dueDate: '2026-01-15',
    comments: [],
  },
  {
    id: 'TASK-002',
    title: 'Steel Frame Assembly',
    description: 'Verify steel frame assembly process',
    priority: 'High',
    status: 'To-Do',
    assignedDate: '2026-01-08',
    dueDate: '2026-01-20',
    comments: [],
  },
  {
    id: 'TASK-003',
    title: 'Safety Audit Report',
    description: 'Complete monthly safety audit',
    priority: 'Medium',
    status: 'Completed',
    assignedDate: '2025-12-28',
    dueDate: '2026-01-10',
    comments: [],
  },
  {
    id: 'TASK-004',
    title: 'Material Quality Check',
    description: 'Verify cement and aggregate quality',
    priority: 'Medium',
    status: 'In Progress',
    assignedDate: '2026-01-06',
    dueDate: '2026-01-16',
    comments: [],
  },
  {
    id: 'TASK-005',
    title: 'Worker Training Session',
    description: 'Conduct site safety training for new workers',
    priority: 'Low',
    status: 'To-Do',
    assignedDate: '2026-01-07',
    dueDate: '2026-01-25',
    comments: [],
  },
];

const mockProjects = [
  {
    id: 'PRJ-001',
    name: 'High-Rise Commercial Complex',
    description: 'Modern office building with 25 floors',
    status: 'In Progress',
    startDate: '2025-06-01',
    endDate: '2027-12-31',
    progress: 35,
    budget: '$5,000,000',
    teamMembers: ['Fatima', 'sara', 'Amir'],
    milestones: [
      { name: 'Foundation Complete', date: '2025-12-15', completed: true },
      { name: 'Structural Frame', date: '2026-06-30', completed: false },
      { name: 'Interior Work', date: '2027-06-30', completed: false },
    ],
  },
  {
    id: 'PRJ-002',
    name: 'Residential Township Phase-2',
    description: 'Residential complex with 500+ units',
    status: 'Planning',
    startDate: '2026-02-01',
    endDate: '2028-06-30',
    progress: 10,
    budget: '$8,500,000',
    teamMembers: ['Khuram', 'Ahmad', 'Sara Khan'],
    milestones: [
      { name: 'Land Preparation', date: '2026-03-30', completed: false },
      { name: 'Infrastructure', date: '2026-12-31', completed: false },
    ],
  },
  {
    id: 'PRJ-003',
    name: 'Highway Expansion Project',
    description: '50km highway expansion with 4 lanes',
    status: 'In Progress',
    startDate: '2025-09-01',
    endDate: '2027-03-31',
    progress: 28,
    budget: '$12,000,000',
    teamMembers: ['Aafa', 'Aresha', 'Rashida'],
    milestones: [
      { name: 'Survey Complete', date: '2025-11-30', completed: true },
      { name: 'First 20km', date: '2026-09-30', completed: false },
    ],
  },
];

const mockBugs = [
  {
    id: 'BUG-001',
    description: 'Concrete cracks in column C-5',
    severity: 'High',
    status: 'Open',
    assignedEngineer: 'Amema',
    reportedDate: '2026-01-08',
  },
  {
    id: 'BUG-002',
    description: 'Deviation in beam alignment',
    severity: 'Medium',
    status: 'In Progress',
    assignedEngineer: 'Iftikhar',
    reportedDate: '2026-01-07',
  },
  {
    id: 'BUG-003',
    description: 'Water leakage at foundation joint',
    severity: 'High',
    status: 'Open',
    assignedEngineer: 'Maryam',
    reportedDate: '2026-01-06',
  },
  {
    id: 'BUG-004',
    description: 'Electrical wiring installation delay',
    severity: 'Low',
    status: 'Resolved',
    assignedEngineer: 'Omar',
    reportedDate: '2025-12-28',
  },
];

const mockNotifications = [
  { id: 1, type: 'task', message: 'New task assigned: Foundation Inspection', time: '2h ago', icon: '📋' },
  { id: 2, type: 'deadline', message: 'Deadline reminder: Safety Audit Report due tomorrow', time: '1h ago', icon: '⏰' },
  { id: 3, type: 'bug', message: 'New bug reported: Concrete cracks in column C-5', time: '30m ago', icon: '🐛' },
  { id: 4, type: 'task', message: 'Task updated: Material Quality Check status changed', time: '1h ago', icon: '✅' },
];

const taskCompletionData = [
  { name: 'To-Do', value: 15 },
  { name: 'In Progress', value: 12 },
  { name: 'Completed', value: 28 },
];

const productivityData = [
  { day: 'Mon', hours: 8, productivity: 85 },
  { day: 'Tue', hours: 9, productivity: 90 },
  { day: 'Wed', hours: 8, productivity: 78 },
  { day: 'Thu', hours: 10, productivity: 92 },
  { day: 'Fri', hours: 8, productivity: 88 },
  { day: 'Sat', hours: 6, productivity: 75 },
];

const COLORS = ['#1e90ff', '#00d4ff', '#00ff88'];

// EngineerDashboard Component
const EngineerDashboard = () => {
  const [tasks, setTasks] = useState(mockTasks);
  const [expandedTaskId, setExpandedTaskId] = useState(null);
  const [commentText, setCommentText] = useState({});
  const [workLog, setWorkLog] = useState('');
  const [hoursWorked, setHoursWorked] = useState('');
  const [bugReport, setBugReport] = useState({ description: '', severity: 'Medium' });
  const [showBugForm, setShowBugForm] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [darkMode, setDarkMode] = useState(true);
  
  // New state for profile and settings
  const [showEditProfile, setShowEditProfile] = useState(false);
  const [showChangePassword, setShowChangePassword] = useState(false);
  const [showNotificationSettings, setShowNotificationSettings] = useState(false);
  const [showPrivacySettings, setShowPrivacySettings] = useState(false);
  const [engineer, setEngineer] = useState(mockEngineer);
  const [profileData, setProfileData] = useState({ name: mockEngineer.name, email: mockEngineer.email, phone: mockEngineer.phone });
  const [passwordData, setPasswordData] = useState({ current: '', new: '', confirm: '' });
  const [notifications, setNotifications] = useState({ email: true, sms: true, push: true, taskUpdate: true, deadline: true });
  const [teamMessages, setTeamMessages] = useState([
    { author: 'Priya Singh', text: 'Foundation inspection completed for block A. No issues found.', time: '10:30 AM' },
    { author: 'Amit Patel', text: 'Steel delivery delayed by 2 days. Updated schedule attached.', time: '11:15 AM' }
  ]);
  const [messageInput, setMessageInput] = useState('');
  const [supportForm, setSupportForm] = useState({ name: '', email: '', issueType: 'Technical Issue', message: '' });
  const [contactForm, setContactForm] = useState({ name: '', email: '', issueType: 'Technical Issue', message: '' });

  // Update time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Task Management Handlers
  const updateTaskStatus = (taskId, newStatus) => {
    const task = tasks.find(t => t.id === taskId);
    setTasks(tasks.map(task => 
      task.id === taskId ? { ...task, status: newStatus } : task
    ));
    alert(`✓ Task Updated!\n\nTask: ${task?.title}\nNew Status: ${newStatus}\nUpdated at: ${new Date().toLocaleTimeString()}`);
  };

  const addComment = (taskId) => {
    if (commentText[taskId]?.trim()) {
      const task = tasks.find(t => t.id === taskId);
      setTasks(tasks.map(task => 
        task.id === taskId 
          ? { ...task, comments: [...task.comments, commentText[taskId]] }
          : task
      ));
      setCommentText({ ...commentText, [taskId]: '' });
      alert(`✓ Comment Added!\n\nComment: "${commentText[taskId]}"\nOn task: ${task?.title}\nTime: ${new Date().toLocaleTimeString()}`);
    } else {
      alert('⚠️ Please enter a comment!');
    }
  };

  const submitBugReport = () => {
    if (bugReport.description.trim()) {
      const bugId = `BUG-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
      const reportContent = `\n🐛 Bug Report Submitted\n\nBug ID: ${bugId}\nDescription: ${bugReport.description}\nSeverity: ${bugReport.severity}\nReported at: ${new Date().toLocaleString()}\n\n✓ Your bug report has been recorded. The team will review it soon.`;
      alert(reportContent);
      setBugReport({ description: '', severity: 'Medium' });
      setShowBugForm(false);
    } else {
      alert('⚠️ Please enter a bug description!');
    }
  };

  // Profile and Settings Handlers
  const handleEditProfile = () => {
    if (profileData.name.trim() && profileData.email.trim()) {
      setEngineer({ ...engineer, name: profileData.name, email: profileData.email, phone: profileData.phone });
      setShowEditProfile(false);
      alert(`✓ Profile Updated Successfully!\n\nName: ${profileData.name}\nEmail: ${profileData.email}\nPhone: ${profileData.phone}\n\nChanges saved at: ${new Date().toLocaleTimeString()}`);
    } else {
      alert('⚠️ Please fill in Name and Email fields!');
    }
  };

  const handleChangePassword = () => {
    if (passwordData.current && passwordData.new && passwordData.confirm) {
      if (passwordData.new === passwordData.confirm) {
        setPasswordData({ current: '', new: '', confirm: '' });
        setShowChangePassword(false);
        alert(`✓ Password Changed Successfully!\n\nYour password has been updated.\nPlease log in again with your new password.`);
      } else {
        alert('⚠️ New passwords do not match!\nPlease try again.');
      }
    } else {
      alert('⚠️ Please fill all password fields!');
    }
  };

  const handleSaveNotifications = () => {
    const activeNotifs = Object.entries(notifications)
      .filter(([_, val]) => val)
      .map(([key, _]) => key)
      .join(', ');
    alert(`✓ Notification Settings Saved!\n\nActive: ${activeNotifs || 'None'}\n\nYou will receive notifications via enabled channels.`);
    setShowNotificationSettings(false);
  };

  const handleSavePrivacy = () => {
    alert(`✓ Privacy Settings Saved!\n\nYour privacy preferences have been updated.\nThese settings control what information is visible to team members.`);
    setShowPrivacySettings(false);
  };

  const handleSendMessage = () => {
    if (messageInput.trim()) {
      setTeamMessages([...teamMessages, { author: engineer.name, text: messageInput, time: new Date().toLocaleTimeString() }]);
      setMessageInput('');
      alert(`✓ Message sent to team!\n\nMessage: "${messageInput}"\nTime: ${new Date().toLocaleTimeString()}`);
    } else {
      alert('⚠️ Please enter a message!');
    }
  };

  const handleSupportSubmit = () => {
    if (supportForm.name && supportForm.email && supportForm.message) {
      const ticketId = `SUP-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
      alert(`✓ Support Ticket Submitted!\n\nTicket ID: ${ticketId}\nIssue Type: ${supportForm.issueType}\nPriority: High\nStatus: Open\n\nOur team will get back to you within 24 hours.\nConfirmation email sent to: ${supportForm.email}`);
      setSupportForm({ name: '', email: '', issueType: 'Technical Issue', message: '' });
    } else {
      alert('⚠️ Please fill in all fields!');
    }
  };

  const handleSaveWorkLog = () => {
    if (workLog.trim() || hoursWorked) {
      const logId = `LOG-${Date.now()}`;
      alert(`✓ Work Log Saved Successfully!\n\nLog ID: ${logId}\nDescription: ${workLog || 'No description'}\nHours Worked: ${hoursWorked || '0'} hours\nLogged at: ${new Date().toLocaleString()}\n\nYour work entry has been recorded in the system.`);
      setWorkLog('');
      setHoursWorked('');
    } else {
      alert('⚠️ Please enter work log details!');
    }
  };

  const handleExport = (type) => {
    const timestamp = new Date().toLocaleString();
    const filename = `${type}-${Date.now()}.${type.includes('PDF') ? 'pdf' : 'xlsx'}`;
    
    let content = '';
    if (type.includes('Task')) {
      content = `Task History Report\nGenerated: ${timestamp}\n\n${mockTasks.map(t => `${t.title} - ${t.status} (${t.priority})`).join('\n')}`;
    } else if (type.includes('Project')) {
      content = `Project History Report\nGenerated: ${timestamp}\n\n${mockProjects.map(p => `${p.name} - ${p.status} (${p.progress}% Complete)`).join('\n')}`;
    } else if (type.includes('Bug')) {
      content = `Bug History Report\nGenerated: ${timestamp}\n\n${mockBugs.map(b => `${b.title} - ${b.status} (${b.severity})`).join('\n')}`;
    }
    
    alert(`${type} Export\n\n${content}\n\nFile: ${filename}\nDownload initiated!`);
  };

  const handleDownloadDocument = (filename) => {
    const fileSize = Math.random() * (10 - 0.5) + 0.5;
    const downloadTime = Math.floor(Math.random() * (8 - 2) + 2);
    alert(`📥 Downloading: ${filename}\nSize: ${fileSize.toFixed(1)} MB\nEstimated time: ${downloadTime}s\n✓ Download started successfully!`);
  };

  const handleUploadFile = (inputId) => {
    const fileName = prompt('Enter file name to upload (e.g., document.pdf):');
    if (fileName) {
      const fileSize = (Math.random() * 10).toFixed(2);
      alert(`✓ File uploaded successfully!\n\nFile: ${fileName}\nSize: ${fileSize} MB\nUploaded at: ${new Date().toLocaleTimeString()}`);
    }
  };

  // Additional Button Handlers
  const handleLogout = () => {
    const confirmed = window.confirm('Are you sure you want to logout?\n\nYou will be logged out and returned to the login page.');
    if (confirmed) {
      alert(`✓ Logging out...\n\nThank you for using BuildBoard!\nLogged out at: ${new Date().toLocaleTimeString()}\n\nRedirecting to login page...`);
      // In a real app, this would redirect to /login
    }
  };

  const handleOpenUserGuide = () => {
    alert(`📖 User Guide\n\nBuildBoard Engineer Dashboard Guide\n\nTopics:\n• Task Management\n• Project Overview\n• Bug Reporting\n• Time Tracking\n• Document Management\n• Team Communication\n\n✓ Opening user guide in new window...`);
  };

  const handleContactAdmin = () => {
    alert(`👨‍💼 Contact Administrator\n\nAdmin Email: admin@buildboard.com\nAdmin Phone: +91-1234567890\n\n✓ Opening contact form...`);
  };

  const handleMoreFAQ = () => {
    alert(`❓ More FAQs\n\nFrequently Asked Questions:\n\n1. How do I update task status?\n   - Click on a task to expand it, then select a new status from the dropdown.\n\n2. How do I submit a bug report?\n   - Navigate to Bug Reports section and click "Report Bug".\n\n3. How do I download documents?\n   - Go to Documents section and click "Download" next to any file.\n\n4. How do I change my password?\n   - Go to Settings → Change Password.\n\n5. How do I export reports?\n   - Go to Reports & History and select export format (PDF/Excel).\n\n✓ More FAQs loaded...`);
  };

  // Calculate Summary Statistics
  const taskStats = {
    assigned: tasks.length,
    inProgress: tasks.filter(t => t.status === 'In Progress').length,
    completed: tasks.filter(t => t.status === 'Completed').length,
    pending: tasks.filter(t => t.status === 'To-Do').length,
    issues: mockBugs.filter(b => b.status === 'Open').length,
    performance: 87,
  };

  return (
    <div className={`engineer-dashboard ${darkMode ? 'dark-mode' : 'light-mode'}`}>
      {/* Header Section */}
      <header className="dashboard-header">
        <div className="header-left">
          <div className="logo-section">
            <span className="logo">🏗️</span>
            <h1>BuildBoard - Site Engineer Dashboard</h1>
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
          <div className="engineer-greeting">
            <h2>Welcome, {mockEngineer.name}!</h2>
            <p className="role-subtitle">Role: <strong>{mockEngineer.role}</strong></p>
            <p className="system-message">
              All systems operational. You have {taskStats.pending} tasks pending and {taskStats.issues} open issues.
              Great job maintaining our project timeline!
            </p>
          </div>
          <div className="engineer-avatar">
            <span className="avatar-emoji">{mockEngineer.avatar}</span>
          </div>
        </div>
      </section>

      {/* Summary Cards */}
      <section className="summary-cards">
        <div className="card metric-card">
          <div className="metric-icon">📋</div>
          <div className="metric-content">
            <p className="metric-label">Assigned Tasks</p>
            <p className="metric-value">{taskStats.assigned}</p>
          </div>
        </div>

        <div className="card metric-card">
          <div className="metric-icon">⚙️</div>
          <div className="metric-content">
            <p className="metric-label">In Progress</p>
            <p className="metric-value">{taskStats.inProgress}</p>
          </div>
        </div>

        <div className="card metric-card">
          <div className="metric-icon">✅</div>
          <div className="metric-content">
            <p className="metric-label">Completed</p>
            <p className="metric-value">{taskStats.completed}</p>
          </div>
        </div>

        <div className="card metric-card">
          <div className="metric-icon">🐛</div>
          <div className="metric-content">
            <p className="metric-label">Open Issues</p>
            <p className="metric-value">{taskStats.issues}</p>
          </div>
        </div>

        <div className="card metric-card">
          <div className="metric-icon">📅</div>
          <div className="metric-content">
            <p className="metric-label">Upcoming</p>
            <p className="metric-value">{taskStats.pending}</p>
          </div>
        </div>

        <div className="card metric-card">
          <div className="metric-icon">⭐</div>
          <div className="metric-content">
            <p className="metric-label">Performance</p>
            <p className="metric-value">{taskStats.performance}%</p>
          </div>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="dashboard-grid">
        {/* Left Column */}
        <div className="grid-left">
          {/* Task Management */}
          <section className="card section-card">
            <h3 className="section-title">📋 Task Management</h3>
            <div className="tasks-table-wrapper">
              <table className="tasks-table">
                <thead>
                  <tr>
                    <th>Task ID</th>
                    <th>Title</th>
                    <th>Priority</th>
                    <th>Status</th>
                    <th>Due Date</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {tasks.map(task => (
                    <React.Fragment key={task.id}>
                      <tr className={`task-row priority-${task.priority.toLowerCase()}`}>
                        <td>{task.id}</td>
                        <td>{task.title}</td>
                        <td>
                          <span className={`priority-badge priority-${task.priority.toLowerCase()}`}>
                            {task.priority}
                          </span>
                        </td>
                        <td>
                          <select
                            className={`status-dropdown status-${task.status.toLowerCase().replace(' ', '-')}`}
                            value={task.status}
                            onChange={(e) => updateTaskStatus(task.id, e.target.value)}
                          >
                            <option>To-Do</option>
                            <option>In Progress</option>
                            <option>Completed</option>
                          </select>
                        </td>
                        <td>{task.dueDate}</td>
                        <td>
                          <button
                            className="expand-btn"
                            onClick={() => setExpandedTaskId(expandedTaskId === task.id ? null : task.id)}
                          >
                            {expandedTaskId === task.id ? '−' : '+'}
                          </button>
                        </td>
                      </tr>
                      {expandedTaskId === task.id && (
                        <tr className="task-details-row">
                          <td colSpan="6">
                            <div className="task-details">
                              <div className="detail-section">
                                <p><strong>Description:</strong> {task.description}</p>
                                <p><strong>Assigned:</strong> {task.assignedDate}</p>
                              </div>
                              <div className="comments-section">
                                <h5>Comments ({task.comments.length})</h5>
                                {task.comments.map((comment, idx) => (
                                  <div key={idx} className="comment">{comment}</div>
                                ))}
                                <div className="comment-input-group">
                                  <input
                                    type="text"
                                    placeholder="Add a comment..."
                                    value={commentText[task.id] || ''}
                                    onChange={(e) => setCommentText({ ...commentText, [task.id]: e.target.value })}
                                  />
                                  <button onClick={() => addComment(task.id)}>Post</button>
                                </div>
                              </div>
                              <div className="file-upload-section">
                                <label>Upload File:</label>
                                <input type="file" className="file-input" />
                              </div>
                            </div>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Project Management */}
          <section className="card section-card">
            <h3 className="section-title">🏗️ Assigned Projects</h3>
            <div className="projects-container">
              {mockProjects.map(project => (
                <div key={project.id} className="project-card">
                  <div className="project-header">
                    <h4>{project.name}</h4>
                    <span className={`project-status status-${project.status.toLowerCase().replace('-', '')}`}>
                      {project.status}
                    </span>
                  </div>
                  <p className="project-description">{project.description}</p>
                  <div className="project-progress">
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width: `${project.progress}%` }}></div>
                    </div>
                    <span className="progress-text">{project.progress}% Complete</span>
                  </div>
                  <div className="project-timeline">
                    <span>📅 {project.startDate} to {project.endDate}</span>
                    <span>💰 Budget: {project.budget}</span>
                  </div>
                  <div className="milestones">
                    <strong>Milestones:</strong>
                    <ul>
                      {project.milestones.map((milestone, idx) => (
                        <li key={idx} className={milestone.completed ? 'completed' : ''}>
                          {milestone.completed ? '✅' : '⏳'} {milestone.name} - {milestone.date}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="team-members">
                    <strong>Team:</strong>
                    {project.teamMembers.map((member, idx) => (
                      <span key={idx} className="member-badge">{member}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Time & Work Tracking */}
          <section className="card section-card">
            <h3 className="section-title">⏱️ Time & Work Tracking</h3>
            <div className="time-tracking-section">
              <div className="work-log">
                <label>Daily Work Log:</label>
                <textarea
                  placeholder="Write your daily work summary here..."
                  value={workLog}
                  onChange={(e) => setWorkLog(e.target.value)}
                  rows="4"
                ></textarea>
              </div>
              <div className="hours-input">
                <label>Hours Worked Today:</label>
                <input
                  type="number"
                  placeholder="Enter hours"
                  value={hoursWorked}
                  onChange={(e) => setHoursWorked(e.target.value)}
                  min="0"
                  max="24"
                />
                <button className="save-btn" onClick={handleSaveWorkLog}>Save Log</button>
              </div>
              <table className="timesheet-table">
                <thead>
                  <tr>
                    <th>Day</th>
                    <th>Hours</th>
                    <th>Productivity</th>
                    <th>Overtime</th>
                  </tr>
                </thead>
                <tbody>
                  {productivityData.map((day, idx) => (
                    <tr key={idx}>
                      <td>{day.day}</td>
                      <td>{day.hours}h</td>
                      <td>
                        <div className="productivity-bar">
                          <div style={{ width: `${day.productivity}%` }}></div>
                        </div>
                        {day.productivity}%
                      </td>
                      <td>{day.hours > 8 ? `+${day.hours - 8}h` : 'None'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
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

          {/* Performance & Analytics */}
          <section className="card section-card">
            <h3 className="section-title">📊 Performance & Analytics</h3>
            <div className="charts-container">
              <div className="chart-wrapper">
                <h5>Task Completion</h5>
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie
                      data={taskCompletionData}
                      cx="50%"
                      cy="50%"
                      innerRadius={40}
                      outerRadius={70}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {COLORS.map((color, index) => (
                        <Cell key={`cell-${index}`} fill={color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="chart-wrapper">
                <h5>Weekly Productivity</h5>
                <ResponsiveContainer width="100%" height={200}>
                  <LineChart data={productivityData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                    <XAxis dataKey="day" stroke="#888" />
                    <YAxis stroke="#888" />
                    <Tooltip />
                    <Line type="monotone" dataKey="productivity" stroke="#1e90ff" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <div className="chart-wrapper">
                <h5>Hours Worked This Week</h5>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={productivityData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                    <XAxis dataKey="day" stroke="#888" />
                    <YAxis stroke="#888" />
                    <Tooltip />
                    <Bar dataKey="hours" fill="#00d4ff" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </section>

          {/* Bug / Issue Tracking */}
          <section className="card section-card">
            <div className="section-header">
              <h3 className="section-title">🐛 Bug & Issue Tracking</h3>
              <button
                className="report-bug-btn"
                onClick={() => setShowBugForm(!showBugForm)}
              >
                Report Bug
              </button>
            </div>
            
            {showBugForm && (
              <div className="bug-report-form">
                <textarea
                  placeholder="Describe the bug..."
                  value={bugReport.description}
                  onChange={(e) => setBugReport({ ...bugReport, description: e.target.value })}
                  rows="3"
                ></textarea>
                <select
                  value={bugReport.severity}
                  onChange={(e) => setBugReport({ ...bugReport, severity: e.target.value })}
                >
                  <option>Low</option>
                  <option>Medium</option>
                  <option>High</option>
                  <option>Critical</option>
                </select>
                <div className="form-actions">
                  <button className="submit-btn" onClick={submitBugReport}>Submit</button>
                  <button className="cancel-btn" onClick={() => setShowBugForm(false)}>Cancel</button>
                </div>
              </div>
            )}

            <div className="bugs-table-wrapper">
              <table className="bugs-table">
                <thead>
                  <tr>
                    <th>Bug ID</th>
                    <th>Description</th>
                    <th>Severity</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {mockBugs.map(bug => (
                    <tr key={bug.id} className={`severity-${bug.severity.toLowerCase()}`}>
                      <td>{bug.id}</td>
                      <td>{bug.description}</td>
                      <td>
                        <span className={`severity-badge severity-${bug.severity.toLowerCase()}`}>
                          {bug.severity}
                        </span>
                      </td>
                      <td>
                        <span className={`bug-status status-${bug.status.toLowerCase().replace(' ', '-')}`}>
                          {bug.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Documents & Resources */}
          <section className="card section-card">
            <h3 className="section-title">📄 Documents & Resources</h3>
            <div className="documents-section">
              <div className="doc-category">
                <h5>📋 Technical Docs</h5>
                <ul>
                  <li><a href="#download" onClick={(e) => { e.preventDefault(); handleDownloadDocument('Structural Design Specifications.pdf'); }}>Structural Design Specifications.pdf</a></li>
                  <li><a href="#download" onClick={(e) => { e.preventDefault(); handleDownloadDocument('Foundation Design Report.pdf'); }}>Foundation Design Report.pdf</a></li>
                  <li><a href="#download" onClick={(e) => { e.preventDefault(); handleDownloadDocument('BIM Model - Phase 1.revit'); }}>BIM Model - Phase 1.revit</a></li>
                </ul>
              </div>
              <div className="doc-category">
                <h5>🎨 Design Files</h5>
                <ul>
                  <li><a href="#download" onClick={(e) => { e.preventDefault(); handleDownloadDocument('Architectural Drawings.dwg'); }}>Architectural Drawings.dwg</a></li>
                  <li><a href="#download" onClick={(e) => { e.preventDefault(); handleDownloadDocument('Site Layout Plan.png'); }}>Site Layout Plan.png</a></li>
                  <li><a href="#download" onClick={(e) => { e.preventDefault(); handleDownloadDocument('3D Visualization.mp4'); }}>3D Visualization.mp4</a></li>
                </ul>
              </div>
              <div className="doc-category">
                <h5>⚠️ Safety Documents</h5>
                <ul>
                  <li><a href="#download" onClick={(e) => { e.preventDefault(); handleDownloadDocument('Safety Protocol Manual.pdf'); }}>Safety Protocol Manual.pdf</a></li>
                  <li><a href="#download" onClick={(e) => { e.preventDefault(); handleDownloadDocument('OSHA Compliance Checklist.docx'); }}>OSHA Compliance Checklist.docx</a></li>
                  <li><a href="#download" onClick={(e) => { e.preventDefault(); handleDownloadDocument('Emergency Response Plan.pdf'); }}>Emergency Response Plan.pdf</a></li>
                </ul>
              </div>
              <div className="upload-doc">
                <label>Upload Document:</label>
                <input type="file" className="file-input" />
                <button className="upload-btn" onClick={() => handleUploadFile('doc-upload')}>Upload</button>
              </div>
            </div>
          </section>
        </div>
      </section>

      {/* Additional Sections - Full Width */}
      <section className="dashboard-grid full-width">
        <div className="grid-full">
          {/* Communication & Collaboration */}
          <section className="card section-card">
            <h3 className="section-title">💬 Communication & Collaboration</h3>
            <div className="collaboration-section">
              <div className="team-chat">
                <h5>Team Messages</h5>
                <div className="chat-messages">
                  {teamMessages.map((msg, idx) => (
                    <div key={idx} className="message">
                      <span className="message-author">{msg.author}:</span>
                      <p>{msg.text}</p>
                      <span className="message-time">{msg.time}</span>
                    </div>
                  ))}
                </div>
                <div className="message-input">
                  <input
                    type="text"
                    placeholder="Type a message..."
                    value={messageInput}
                    onChange={(e) => setMessageInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  />
                  <button onClick={handleSendMessage}>Send</button>
                </div>
              </div>

              <div className="meetings">
                <h5>Upcoming Meetings</h5>
                <ul className="meeting-list">
                  <li>🤝 <strong>Site Review Meeting</strong> - Today at 2:00 PM - Conference Room A</li>
                  <li>🤝 <strong>Budget Review</strong> - Tomorrow at 10:00 AM - Virtual</li>
                  <li>🤝 <strong>Safety Audit</strong> - Friday at 3:00 PM - Site Office</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Calendar & Schedule */}
          <section className="card section-card">
            <h3 className="section-title">📅 Calendar & Schedule</h3>
            <div className="calendar-section">
              <div className="calendar-placeholder">
                <p>📆 Calendar View (January 2026)</p>
                <div className="upcoming-events">
                  <h5>Important Events:</h5>
                  <ul>
                    <li>⏳ 2026-01-15: Foundation Inspection Deadline</li>
                    <li>⏳ 2026-01-20: Steel Frame Assembly Due</li>
                    <li>⏳ 2026-01-25: Worker Training Completion</li>
                    <li>🏖️ 2026-02-01: Project Leave (5 days)</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Profile & Settings */}
          <section className="card section-card">
            <h3 className="section-title">👤 Profile & Settings</h3>
            <div className="profile-settings">
              <div className="profile-card">
                <div className="profile-header">
                  <span className="profile-avatar">{engineer.avatar}</span>
                  <div className="profile-info">
                    <h4>{engineer.name}</h4>
                    <p>{engineer.role}</p>
                    <p className="profile-email">{engineer.email}</p>
                  </div>
                </div>
                <div className="profile-details">
                  <p><strong>Phone:</strong> {engineer.phone}</p>
                  <p><strong>Employee ID:</strong> {engineer.id}</p>
                  <p><strong>Member Since:</strong> {engineer.joinDate}</p>
                </div>
                <div className="skills-section">
                  <strong>Skills:</strong>
                  <div className="skills-list">
                    {engineer.skills.map((skill, idx) => (
                      <span key={idx} className="skill-tag">{skill}</span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="settings-options">
                <button className="settings-btn" onClick={() => setShowEditProfile(!showEditProfile)}>✏️ Edit Profile</button>
                <button className="settings-btn" onClick={() => setShowChangePassword(!showChangePassword)}>🔐 Change Password</button>
                <button className="settings-btn" onClick={() => setShowNotificationSettings(!showNotificationSettings)}>🔔 Notification Settings</button>
                <button className="settings-btn" onClick={() => setShowPrivacySettings(!showPrivacySettings)}>📊 Privacy Settings</button>
              </div>

              {/* Edit Profile Modal */}
              {showEditProfile && (
                <div style={{ background: 'rgba(30, 144, 255, 0.05)', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '16px', marginTop: '12px' }}>
                  <h5 style={{ marginBottom: '12px' }}>Edit Profile</h5>
                  <input
                    type="text"
                    placeholder="Name"
                    value={profileData.name}
                    onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                    style={{ width: '100%', padding: '8px', marginBottom: '8px', border: '1px solid var(--border-color)', borderRadius: '6px', background: 'rgba(30, 144, 255, 0.05)', color: '#1a202c' }}
                  />
                  <input
                    type="email"
                    placeholder="Email"
                    value={profileData.email}
                    onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                    style={{ width: '100%', padding: '8px', marginBottom: '8px', border: '1px solid var(--border-color)', borderRadius: '6px', background: 'rgba(30, 144, 255, 0.05)', color: '#1a202c' }}
                  />
                  <input
                    type="text"
                    placeholder="Phone"
                    value={profileData.phone}
                    onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                    style={{ width: '100%', padding: '8px', marginBottom: '12px', border: '1px solid var(--border-color)', borderRadius: '6px', background: 'rgba(30, 144, 255, 0.05)', color: '#1a202c' }}
                  />
                  <button onClick={handleEditProfile} style={{ padding: '8px 16px', background: '#1e90ff', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', marginRight: '8px' }}>Save</button>
                  <button onClick={() => setShowEditProfile(false)} style={{ padding: '8px 16px', background: '#666', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>Cancel</button>
                </div>
              )}

              {/* Change Password Modal */}
              {showChangePassword && (
                <div style={{ background: 'rgba(30, 144, 255, 0.05)', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '16px', marginTop: '12px' }}>
                  <h5 style={{ marginBottom: '12px' }}>Change Password</h5>
                  <input
                    type="password"
                    placeholder="Current Password"
                    value={passwordData.current}
                    onChange={(e) => setPasswordData({ ...passwordData, current: e.target.value })}
                    style={{ width: '100%', padding: '8px', marginBottom: '8px', border: '1px solid var(--border-color)', borderRadius: '6px', background: 'rgba(30, 144, 255, 0.05)', color: '#1a202c' }}
                  />
                  <input
                    type="password"
                    placeholder="New Password"
                    value={passwordData.new}
                    onChange={(e) => setPasswordData({ ...passwordData, new: e.target.value })}
                    style={{ width: '100%', padding: '8px', marginBottom: '8px', border: '1px solid var(--border-color)', borderRadius: '6px', background: 'rgba(30, 144, 255, 0.05)', color: '#1a202c' }}
                  />
                  <input
                    type="password"
                    placeholder="Confirm New Password"
                    value={passwordData.confirm}
                    onChange={(e) => setPasswordData({ ...passwordData, confirm: e.target.value })}
                    style={{ width: '100%', padding: '8px', marginBottom: '12px', border: '1px solid var(--border-color)', borderRadius: '6px', background: 'rgba(30, 144, 255, 0.05)', color: '#1a202c' }}
                  />
                  <button onClick={handleChangePassword} style={{ padding: '8px 16px', background: '#1e90ff', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', marginRight: '8px' }}>Update</button>
                  <button onClick={() => setShowChangePassword(false)} style={{ padding: '8px 16px', background: '#666', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>Cancel</button>
                </div>
              )}

              {/* Notification Settings Modal */}
              {showNotificationSettings && (
                <div style={{ background: 'rgba(30, 144, 255, 0.05)', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '16px', marginTop: '12px' }}>
                  <h5 style={{ marginBottom: '12px' }}>Notification Settings</h5>
                  <label style={{ display: 'flex', alignItems: 'center', marginBottom: '10px', cursor: 'pointer' }}>
                    <input type="checkbox" checked={notifications.email} onChange={(e) => setNotifications({ ...notifications, email: e.target.checked })} />
                    <span style={{ marginLeft: '8px' }}>Email Notifications</span>
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', marginBottom: '10px', cursor: 'pointer' }}>
                    <input type="checkbox" checked={notifications.sms} onChange={(e) => setNotifications({ ...notifications, sms: e.target.checked })} />
                    <span style={{ marginLeft: '8px' }}>SMS Notifications</span>
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', marginBottom: '10px', cursor: 'pointer' }}>
                    <input type="checkbox" checked={notifications.push} onChange={(e) => setNotifications({ ...notifications, push: e.target.checked })} />
                    <span style={{ marginLeft: '8px' }}>Push Notifications</span>
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', marginBottom: '10px', cursor: 'pointer' }}>
                    <input type="checkbox" checked={notifications.taskUpdate} onChange={(e) => setNotifications({ ...notifications, taskUpdate: e.target.checked })} />
                    <span style={{ marginLeft: '8px' }}>Task Updates</span>
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', marginBottom: '12px', cursor: 'pointer' }}>
                    <input type="checkbox" checked={notifications.deadline} onChange={(e) => setNotifications({ ...notifications, deadline: e.target.checked })} />
                    <span style={{ marginLeft: '8px' }}>Deadline Reminders</span>
                  </label>
                  <button onClick={handleSaveNotifications} style={{ padding: '8px 16px', background: '#1e90ff', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', marginRight: '8px' }}>Save</button>
                  <button onClick={() => setShowNotificationSettings(false)} style={{ padding: '8px 16px', background: '#666', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>Cancel</button>
                </div>
              )}

              {/* Privacy Settings Modal */}
              {showPrivacySettings && (
                <div style={{ background: 'rgba(30, 144, 255, 0.05)', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '16px', marginTop: '12px' }}>
                  <h5 style={{ marginBottom: '12px' }}>Privacy Settings</h5>
                  <label style={{ display: 'flex', alignItems: 'center', marginBottom: '10px', cursor: 'pointer' }}>
                    <input type="checkbox" defaultChecked />
                    <span style={{ marginLeft: '8px' }}>Show Profile to Team</span>
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', marginBottom: '10px', cursor: 'pointer' }}>
                    <input type="checkbox" defaultChecked />
                    <span style={{ marginLeft: '8px' }}>Show Work Status</span>
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', marginBottom: '10px', cursor: 'pointer' }}>
                    <input type="checkbox" defaultChecked />
                    <span style={{ marginLeft: '8px' }}>Allow Message Requests</span>
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', marginBottom: '12px', cursor: 'pointer' }}>
                    <input type="checkbox" />
                    <span style={{ marginLeft: '8px' }}>Data Collection for Analytics</span>
                  </label>
                  <button onClick={handleSavePrivacy} style={{ padding: '8px 16px', background: '#1e90ff', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', marginRight: '8px' }}>Save</button>
                  <button onClick={() => setShowPrivacySettings(false)} style={{ padding: '8px 16px', background: '#666', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>Cancel</button>
                </div>
              )}
            </div>
          </section>

          {/* Reports & History */}
          <section className="card section-card">
            <h3 className="section-title">📈 Reports & History</h3>
            <div className="reports-section">
              <div className="report-buttons">
                <button className="report-btn" onClick={() => handleExport('Task History')}>📋 Task History</button>
                <button className="report-btn" onClick={() => handleExport('Project History')}>🏗️ Project History</button>
                <button className="report-btn" onClick={() => handleExport('Bug History')}>🐛 Bug History</button>
                <button className="report-btn" onClick={() => handleExport('PDF')}>📥 Export to PDF</button>
                <button className="report-btn" onClick={() => handleExport('Excel')}>📊 Export to Excel</button>
              </div>
              <div className="history-summary">
                <h5>Recent Activity</h5>
                <ul>
                  <li>✅ Completed: Safety Audit Report - 2026-01-10</li>
                  <li>⚙️ Updated: Material Quality Check Status - 2026-01-09</li>
                  <li>📋 Assigned: Foundation Inspection - 2026-01-08</li>
                  <li>🐛 Reported: Concrete cracks in column C-5 - 2026-01-08</li>
                  <li>✅ Completed: Monthly Safety Inspection - 2025-12-30</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Security & Access */}
          <section className="card section-card">
            <h3 className="section-title">🔒 Security & Access</h3>
            <div className="security-section">
              <div className="access-info">
                <p><strong>Role:</strong> <span className="role-badge">Senior Site Engineer</span></p>
                <p><strong>Access Level:</strong> <span className="access-badge">Level 3 - Full Access</span></p>
                <p><strong>Current Session:</strong> Active - Started at 09:15 AM</p>
                <p><strong>Session Timeout:</strong> 1 hour 45 minutes remaining</p>
              </div>

              <div className="login-history">
                <h5>Recent Login History:</h5>
                <table className="login-table">
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Time</th>
                      <th>Device</th>
                      <th>Location</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>2026-01-09</td>
                      <td>09:15 AM</td>
                      <td>Desktop</td>
                      <td>Site Office</td>
                    </tr>
                    <tr>
                      <td>2026-01-08</td>
                      <td>08:45 AM</td>
                      <td>Desktop</td>
                      <td>Site Office</td>
                    </tr>
                    <tr>
                      <td>2026-01-07</td>
                      <td>07:30 AM</td>
                      <td>Mobile</td>
                      <td>Site Location</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="logout-section">
                <button className="logout-btn" onClick={handleLogout}>🚪 Logout</button>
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
                  <li><strong>How do I update my task status?</strong> - Click on the status dropdown in the Task Management table.</li>
                  <li><strong>How do I report a bug?</strong> - Click the "Report Bug" button in the Bug Tracking section.</li>
                  <li><strong>How do I access project documents?</strong> - Visit the Documents & Resources section to download files.</li>
                  <li><strong>How do I update my profile?</strong> - Click "Edit Profile" in the Profile & Settings section.</li>
                </ul>
              </div>

              <div className="support-forms">
                <h5>Contact Support</h5>
                <div className="contact-form">
                  <input type="text" placeholder="Your name" value={supportForm.name} onChange={(e) => setSupportForm({ ...supportForm, name: e.target.value })} />
                  <input type="email" placeholder="Your email" value={supportForm.email} onChange={(e) => setSupportForm({ ...supportForm, email: e.target.value })} />
                  <select value={supportForm.issueType} onChange={(e) => setSupportForm({ ...supportForm, issueType: e.target.value })}>
                    <option>Select Issue Type</option>
                    <option>Technical Issue</option>
                    <option>Account Issue</option>
                    <option>Feature Request</option>
                    <option>Other</option>
                  </select>
                  <textarea placeholder="Describe your issue..." rows="4" value={supportForm.message} onChange={(e) => setSupportForm({ ...supportForm, message: e.target.value })}></textarea>
                  <button className="submit-support-btn" onClick={handleSupportSubmit}>Submit Ticket</button>
                </div>

                <div className="support-links">
                  <a href="#guide" onClick={(e) => { e.preventDefault(); handleOpenUserGuide(); }}>📖 User Guide</a>
                  <a href="#admin" onClick={(e) => { e.preventDefault(); handleContactAdmin(); }}>👨‍💼 Contact Admin</a>
                  <a href="#faq" onClick={(e) => { e.preventDefault(); handleMoreFAQ(); }}>❓ More FAQ</a>
                </div>
              </div>
            </div>
          </section>
        </div>
      </section>

      {/* Footer */}
      <footer className="dashboard-footer">
        <p>&copy; 2026 BuildBoard - Site Engineer Dashboard. All rights reserved.</p>
        <p>Version 1.0 | Last Updated: {currentTime.toLocaleDateString()}</p>
      </footer>
    </div>
  );
};

export default EngineerDashboard;
