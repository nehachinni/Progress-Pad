import { User, Team, Task, WorkAssignment, TimeEntry, ChatRoom, Document } from '@/types';

export const mockUsers: User[] = [
  // Admin
  { id: 'admin-1', name: 'Sarah Admin', email: 'admin@progresspad.com', role: 'admin', avatar: '' },
  
  // Managers
  { id: 'manager-1', name: 'John Manager', email: 'john@progresspad.com', role: 'manager', avatar: '' },
  { id: 'manager-2', name: 'Emily Manager', email: 'emily@progresspad.com', role: 'manager', avatar: '' },
  
  // Team Leaders
  { id: 'leader-1', name: 'Michael Leader', email: 'michael@progresspad.com', role: 'leader', teamId: 'team-1', managerId: 'manager-1', avatar: '' },
  { id: 'leader-2', name: 'Jessica Leader', email: 'jessica@progresspad.com', role: 'leader', teamId: 'team-2', managerId: 'manager-1', avatar: '' },
  { id: 'leader-3', name: 'David Leader', email: 'david@progresspad.com', role: 'leader', teamId: 'team-3', managerId: 'manager-2', avatar: '' },
  
  // Employees
  { id: 'emp-1', name: 'Alice Employee', email: 'alice@progresspad.com', role: 'employee', teamId: 'team-1', avatar: '' },
  { id: 'emp-2', name: 'Bob Employee', email: 'bob@progresspad.com', role: 'employee', teamId: 'team-1', avatar: '' },
  { id: 'emp-3', name: 'Carol Employee', email: 'carol@progresspad.com', role: 'employee', teamId: 'team-2', avatar: '' },
  { id: 'emp-4', name: 'Dan Employee', email: 'dan@progresspad.com', role: 'employee', teamId: 'team-2', avatar: '' },
  { id: 'emp-5', name: 'Eva Employee', email: 'eva@progresspad.com', role: 'employee', teamId: 'team-3', avatar: '' },
  { id: 'emp-6', name: 'Frank Employee', email: 'frank@progresspad.com', role: 'employee', teamId: 'team-3', avatar: '' },
];

export const mockTeams: Team[] = [
  { id: 'team-1', name: 'Alpha Team', managerId: 'manager-1', leaderId: 'leader-1', members: ['emp-1', 'emp-2'] },
  { id: 'team-2', name: 'Beta Team', managerId: 'manager-1', leaderId: 'leader-2', members: ['emp-3', 'emp-4'] },
  { id: 'team-3', name: 'Gamma Team', managerId: 'manager-2', leaderId: 'leader-3', members: ['emp-5', 'emp-6'] },
];

export const mockTasks: Task[] = [
  {
    id: 'task-1',
    title: 'Complete Dashboard Design',
    description: 'Design the main dashboard components with all required widgets',
    deadline: '2024-12-15',
    priority: 'high',
    status: 'in-progress',
    assignedTo: 'emp-1',
    assignedBy: 'leader-1',
    createdAt: '2024-12-01',
  },
  {
    id: 'task-2',
    title: 'API Integration',
    description: 'Integrate the backend API with frontend components',
    deadline: '2024-12-20',
    priority: 'medium',
    status: 'pending',
    assignedTo: 'emp-2',
    assignedBy: 'leader-1',
    createdAt: '2024-12-02',
  },
  {
    id: 'task-3',
    title: 'User Testing',
    description: 'Conduct user testing sessions and document feedback',
    deadline: '2024-12-18',
    priority: 'low',
    status: 'pending',
    assignedTo: 'emp-3',
    assignedBy: 'leader-2',
    createdAt: '2024-12-03',
  },
  {
    id: 'task-4',
    title: 'Documentation Update',
    description: 'Update project documentation with new features',
    deadline: '2024-12-12',
    priority: 'urgent',
    status: 'completed',
    assignedTo: 'emp-1',
    assignedBy: 'leader-1',
    createdAt: '2024-11-28',
  },
];

export const mockWorkAssignments: WorkAssignment[] = [
  {
    id: 'work-1',
    title: 'Q4 Sprint Planning',
    description: 'Lead the team through Q4 sprint planning and assign resources accordingly',
    deadline: '2024-12-10',
    priority: 'high',
    assignedTo: 'leader-1',
    assignedBy: 'manager-1',
    status: 'in-progress',
    createdAt: '2024-12-01',
  },
  {
    id: 'work-2',
    title: 'Client Deliverables Review',
    description: 'Review all pending client deliverables and ensure quality standards',
    deadline: '2024-12-15',
    priority: 'urgent',
    assignedTo: 'leader-2',
    assignedBy: 'manager-1',
    status: 'pending',
    createdAt: '2024-12-02',
  },
  {
    id: 'work-3',
    title: 'Team Performance Report',
    description: 'Compile team performance metrics for monthly review',
    deadline: '2024-12-20',
    priority: 'medium',
    assignedTo: 'leader-3',
    assignedBy: 'manager-2',
    status: 'pending',
    createdAt: '2024-12-03',
  },
];

export const mockTimeEntries: TimeEntry[] = [
  { id: 'time-1', userId: 'emp-1', clockIn: '2024-12-10T09:00:00', clockOut: '2024-12-10T17:30:00', date: '2024-12-10', totalHours: 8.5 },
  { id: 'time-2', userId: 'emp-1', clockIn: '2024-12-09T08:45:00', clockOut: '2024-12-09T17:15:00', date: '2024-12-09', totalHours: 8.5 },
  { id: 'time-3', userId: 'emp-2', clockIn: '2024-12-10T09:15:00', clockOut: '2024-12-10T18:00:00', date: '2024-12-10', totalHours: 8.75 },
];

export const mockChatRooms: ChatRoom[] = [
  {
    id: 'chat-1',
    name: 'Alpha Team Chat',
    type: 'team',
    participants: ['leader-1', 'emp-1', 'emp-2'],
    messages: [
      { id: 'msg-1', senderId: 'leader-1', senderName: 'Michael Leader', content: 'Good morning team! Let\'s sync up at 10 AM.', timestamp: '2024-12-10T09:00:00', type: 'text' },
      { id: 'msg-2', senderId: 'emp-1', senderName: 'Alice Employee', content: 'Sounds good! I\'ll prepare the status update.', timestamp: '2024-12-10T09:05:00', type: 'text' },
      { id: 'msg-3', senderId: 'emp-2', senderName: 'Bob Employee', content: 'I\'ll be there 👍', timestamp: '2024-12-10T09:07:00', type: 'text' },
    ],
  },
  {
    id: 'chat-2',
    name: 'Direct - John & Michael',
    type: 'direct',
    participants: ['manager-1', 'leader-1'],
    messages: [
      { id: 'msg-4', senderId: 'manager-1', senderName: 'John Manager', content: 'How\'s the sprint going?', timestamp: '2024-12-10T10:00:00', type: 'text' },
      { id: 'msg-5', senderId: 'leader-1', senderName: 'Michael Leader', content: 'On track! We\'ll finish the main features by Friday.', timestamp: '2024-12-10T10:05:00', type: 'text' },
    ],
  },
];

export const mockDocuments: Document[] = [
  { id: 'doc-1', name: 'Project Requirements.pdf', type: 'pdf', size: '2.4 MB', uploadedBy: 'leader-1', uploadedAt: '2024-12-01', url: '#' },
  { id: 'doc-2', name: 'Design Mockups.png', type: 'image', size: '5.1 MB', uploadedBy: 'emp-1', uploadedAt: '2024-12-05', url: '#' },
  { id: 'doc-3', name: 'Sprint Report.pdf', type: 'pdf', size: '1.2 MB', uploadedBy: 'leader-2', uploadedAt: '2024-12-08', url: '#' },
  { id: 'doc-4', name: 'Meeting Notes.pdf', type: 'pdf', size: '0.8 MB', uploadedBy: 'manager-1', uploadedAt: '2024-12-09', url: '#' },
];

// Login credentials for demo
export const demoCredentials = [
  { email: 'admin@progresspad.com', password: 'admin123', role: 'admin' },
  { email: 'john@progresspad.com', password: 'manager123', role: 'manager' },
  { email: 'michael@progresspad.com', password: 'leader123', role: 'leader' },
  { email: 'alice@progresspad.com', password: 'employee123', role: 'employee' },
];
