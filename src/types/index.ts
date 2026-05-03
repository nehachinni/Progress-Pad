// src/types/index.ts

export type UserRole = 'admin' | 'manager' | 'leader' | 'employee';

export interface User {
  id: number;
  email: string;
  name: string;
  role: UserRole;
}

export interface Team {
  id: number;
  name: string;
  managerId: number;
  leaderId?: number;
  members: number[];
}

export interface Task {
  id: number;
  title: string;
  description: string;
  assignedTo: number;
  assignedBy: number;
  teamId?: number;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'pending' | 'in-progress' | 'completed' | 'review';
  deadline: string;
}

export interface WorkAssignment {
  id: number;
  title: string;
  description: string;
  assignedTo: number;
  assignedBy: number;
  teamId?: number;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'pending' | 'in-progress' | 'completed';
  deadline: string;
}

export interface TimeEntry {
  id: number;
  userId: number;
  clockIn: string;
  clockOut?: string;
  totalHours?: number;
  date: string;
}