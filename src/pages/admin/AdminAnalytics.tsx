// @ts-nocheck
// FILE: src/pages/admin/AdminAnalytics.tsx
import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import { 
  Users, 
  Building2, 
  CheckSquare, 
  Clock,
  TrendingUp,
  TrendingDown,
  Activity
} from 'lucide-react';

const API_BASE_URL = 'http://localhost:5000/api';

const AdminAnalytics: React.FC = () => {
  const [analytics, setAnalytics] = useState<any>(null);
  const [users, setUsers] = useState<any[]>([]);
  const [teams, setTeams] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const token = localStorage.getItem('progresspad_token');
      
      // Fetch multiple endpoints
      const [dashboardRes, usersRes, teamsRes] = await Promise.all([
        fetch(`${API_BASE_URL}/admin/dashboard`, {
          headers: { 'Authorization': `Bearer ${token}` }
        }),
        fetch(`${API_BASE_URL}/admin/users`, {
          headers: { 'Authorization': `Bearer ${token}` }
        }),
        fetch(`${API_BASE_URL}/admin/teams`, {
          headers: { 'Authorization': `Bearer ${token}` }
        })
      ]);

      const [dashData, usersData, teamsData] = await Promise.all([
        dashboardRes.json(),
        usersRes.json(),
        teamsRes.json()
      ]);

      if (dashData.success) setAnalytics(dashData.data);
      if (usersData.success) setUsers(usersData.data);
      if (teamsData.success) setTeams(teamsData.data);

    } catch (error) {
      console.error('Error fetching analytics:', error);
      toast.error('Failed to load analytics');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-muted-foreground">Loading analytics...</div>
      </div>
    );
  }

  // Calculate additional metrics
  const totalUsers = users.length;
  const usersByRole = {
    manager: users.filter(u => u.role === 'manager').length,
    leader: users.filter(u => u.role === 'team_leader').length,
    employee: users.filter(u => u.role === 'employee').length
  };

  const avgTeamSize = teams.length > 0 
    ? (teams.reduce((sum, t) => sum + (t.member_count || 0), 0) / teams.length).toFixed(1)
    : 0;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Analytics</h1>
        <p className="text-muted-foreground">Organization insights and metrics</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Users</p>
                <p className="text-3xl font-bold">{totalUsers}</p>
                <p className="text-xs text-green-600 flex items-center gap-1 mt-1">
                  <TrendingUp className="w-3 h-3" />
                  Active organization
                </p>
              </div>
              <Users className="w-10 h-10 text-primary opacity-20" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Teams</p>
                <p className="text-3xl font-bold">{analytics?.totalTeams || 0}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  {analytics?.teamsChange >= 0 ? '+' : ''}{analytics?.teamsChange || 0}% vs last week
                </p>
              </div>
              <Building2 className="w-10 h-10 text-primary opacity-20" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg Team Size</p>
                <p className="text-3xl font-bold">{avgTeamSize}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  members per team
                </p>
              </div>
              <Activity className="w-10 h-10 text-primary opacity-20" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Growth Rate</p>
                <p className="text-3xl font-bold">+{analytics?.managersChange || 0}%</p>
                <p className="text-xs text-green-600 flex items-center gap-1 mt-1">
                  <TrendingUp className="w-3 h-3" />
                  Last 7 days
                </p>
              </div>
              <TrendingUp className="w-10 h-10 text-green-600 opacity-20" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* User Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>User Distribution by Role</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                  <Users className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="font-medium">Managers</p>
                  <p className="text-sm text-muted-foreground">Oversee teams</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold">{usersByRole.manager}</p>
                <p className="text-xs text-muted-foreground">
                  {((usersByRole.manager / totalUsers) * 100).toFixed(0)}%
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                  <Users className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="font-medium">Team Leaders</p>
                  <p className="text-sm text-muted-foreground">Lead teams</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold">{usersByRole.leader}</p>
                <p className="text-xs text-muted-foreground">
                  {((usersByRole.leader / totalUsers) * 100).toFixed(0)}%
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
                  <Users className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <p className="font-medium">Employees</p>
                  <p className="text-sm text-muted-foreground">Execute tasks</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold">{usersByRole.employee}</p>
                <p className="text-xs text-muted-foreground">
                  {((usersByRole.employee / totalUsers) * 100).toFixed(0)}%
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Team Performance */}
        <Card>
          <CardHeader>
            <CardTitle>Top Teams by Size</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {teams
              .sort((a, b) => (b.member_count || 0) - (a.member_count || 0))
              .slice(0, 5)
              .map((team, index) => (
                <div key={team.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="text-sm font-bold">#{index + 1}</span>
                    </div>
                    <div>
                      <p className="font-medium">{team.name}</p>
                      <p className="text-xs text-muted-foreground">
                        Manager: {team.manager_name}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold">{team.member_count}</p>
                    <p className="text-xs text-muted-foreground">members</p>
                  </div>
                </div>
              ))}
            {teams.length === 0 && (
              <p className="text-center py-8 text-muted-foreground">No teams yet</p>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Users</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {users.slice(0, 5).map(user => (
              <div key={user.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-sm font-medium text-primary">
                      {user.name.split(' ').map((n: string) => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <p className="font-medium">{user.name}</p>
                    <p className="text-sm text-muted-foreground">{user.email}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium capitalize">{user.role.replace('_', ' ')}</p>
                  <p className="text-xs text-muted-foreground">
                    {new Date(user.created_at).toLocaleDateString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminAnalytics;