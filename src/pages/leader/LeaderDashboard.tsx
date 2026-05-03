import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { StatCard } from '@/components/ui/stat-card';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { mockUsers, mockTeams, mockTasks, mockWorkAssignments } from '@/data/mockData';
import { Users, ClipboardList, CheckSquare, FileText, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { PriorityBadge } from '@/components/ui/priority-badge';
import { StatusBadge } from '@/components/ui/status-badge';

const LeaderDashboard: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const myTeam = mockTeams.find((t) => t.leaderId === user?.id);
  const teamMembers = myTeam 
    ? mockUsers.filter((u) => myTeam.members.includes(u.id))
    : [];
  const myAssignedWork = mockWorkAssignments.filter((w) => w.assignedTo === user?.id);
  const tasksAssignedByMe = mockTasks.filter((t) => t.assignedBy === user?.id);
  const pendingApprovals = tasksAssignedByMe.filter((t) => t.status === 'review');

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Team Leader Dashboard</h1>
          <p className="text-muted-foreground">
            {myTeam?.name || 'Manage your team'}
          </p>
        </div>
        <Button onClick={() => navigate('/leader/assign-task')}>
          <Plus className="w-4 h-4 mr-2" />
          Assign Task
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Team Members"
          value={teamMembers.length}
          icon={Users}
        />
        <StatCard
          title="Tasks Assigned"
          value={tasksAssignedByMe.length}
          icon={ClipboardList}
        />
        <StatCard
          title="Pending Approvals"
          value={pendingApprovals.length}
          icon={CheckSquare}
        />
        <StatCard
          title="Work From Manager"
          value={myAssignedWork.length}
          icon={FileText}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Work Assignments from Manager */}
        <Card>
          <CardHeader>
            <CardTitle>Work From Manager</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {myAssignedWork.length === 0 ? (
                <p className="text-muted-foreground text-center py-4">
                  No work assignments
                </p>
              ) : (
                myAssignedWork.map((work) => {
                  const manager = mockUsers.find((u) => u.id === work.assignedBy);
                  return (
                    <div
                      key={work.id}
                      className="p-4 rounded-lg border border-border hover:bg-muted/50"
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className="font-medium text-foreground">{work.title}</h4>
                          <p className="text-sm text-muted-foreground mt-1">
                            From: {manager?.name}
                          </p>
                        </div>
                        <div className="flex gap-2">
                          <PriorityBadge priority={work.priority} />
                          <StatusBadge status={work.status} />
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground mt-2">
                        Due: {new Date(work.deadline).toLocaleDateString()}
                      </p>
                    </div>
                  );
                })
              )}
            </div>
          </CardContent>
        </Card>

        {/* Team Members */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Team Members</CardTitle>
            <Button variant="outline" size="sm" onClick={() => navigate('/leader/team')}>
              View All
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {teamMembers.map((member) => {
                const memberTasks = mockTasks.filter((t) => t.assignedTo === member.id);
                const completedTasks = memberTasks.filter((t) => t.status === 'completed');
                return (
                  <div
                    key={member.id}
                    className="flex items-center justify-between p-3 rounded-lg border border-border"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <span className="text-primary font-medium text-sm">
                          {member.name.split(' ').map((n) => n[0]).join('')}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{member.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {completedTasks.length}/{memberTasks.length} tasks completed
                        </p>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      Assign Task
                    </Button>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default LeaderDashboard;
