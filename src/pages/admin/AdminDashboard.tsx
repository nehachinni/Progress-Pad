// @ts-nocheck
import React, { useEffect, useState } from 'react';
import { StatCard } from '@/components/ui/stat-card';
import { DataTable, Column } from '@/components/ui/data-table';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Users, Building2, UserCheck, BarChart3, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

const API_BASE_URL = 'http://localhost:5000/api';

const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState<any>(null);
  const [managers, setManagers] = useState<any[]>([]);
  const [teams, setTeams] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const token = localStorage.getItem('progresspad_token');
      
      if (!token) {
        toast.error('Please login again');
        navigate('/login');
        return;
      }

      // Fetch dashboard stats
      const statsResponse = await fetch(`${API_BASE_URL}/admin/dashboard`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const statsData = await statsResponse.json();
      
      if (statsData.success) {
        setStats(statsData.data);
      }

      // Fetch managers
      const managersResponse = await fetch(`${API_BASE_URL}/admin/managers`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const managersData = await managersResponse.json();
      
      if (managersData.success) {
        setManagers(managersData.data);
      }

      // Fetch teams
      const teamsResponse = await fetch(`${API_BASE_URL}/admin/teams`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const teamsData = await teamsResponse.json();
      
      if (teamsData.success) {
        setTeams(teamsData.data);
      }

    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const managersColumns: Column<any>[] = [
    { key: 'name', header: 'Name' },
    { key: 'email', header: 'Email' },
    {
      key: 'team_count',
      header: 'Teams',
      render: (manager) => (
        <span>{manager.team_count} team{manager.team_count !== 1 ? 's' : ''}</span>
      ),
    },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-muted-foreground">Loading dashboard...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Admin Dashboard</h1>
          <p className="text-muted-foreground">Overview of your organization</p>
        </div>
        <Button onClick={() => navigate('/admin/add-manager')}>
          <Plus className="w-4 h-4 mr-2" />
          Add Manager
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Managers"
          value={stats?.totalManagers || 0}
          icon={Users}
          trend={{ value: stats?.managersChange || 0, isPositive: (stats?.managersChange || 0) >= 0 }}
        />
        <StatCard
          title="Total Teams"
          value={stats?.totalTeams || 0}
          icon={Building2}
          trend={{ value: stats?.teamsChange || 0, isPositive: (stats?.teamsChange || 0) >= 0 }}
        />
        <StatCard
          title="Team Leaders"
          value={stats?.totalTeamLeaders || 0}
          icon={UserCheck}
          trend={{ value: stats?.leadersChange || 0, isPositive: (stats?.leadersChange || 0) >= 0 }}
        />
        <StatCard
          title="Total Employees"
          value={stats?.totalEmployees || 0}
          icon={BarChart3}
          trend={{ value: stats?.employeesChange || 0, isPositive: (stats?.employeesChange || 0) >= 0 }}
        />
      </div>

      {/* Managers Table */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg">Managers Overview</CardTitle>
          <Button variant="outline" size="sm" onClick={() => navigate('/admin/managers')}>
            View All
          </Button>
        </CardHeader>
        <CardContent>
          {managers.length > 0 ? (
            <DataTable columns={managersColumns} data={managers} />
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              No managers found. Add your first manager to get started.
            </div>
          )}
        </CardContent>
      </Card>

      {/* Teams Overview */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg">Teams Overview</CardTitle>
          <Button variant="outline" size="sm" onClick={() => navigate('/admin/teams')}>
            View All
          </Button>
        </CardHeader>
        <CardContent>
          {teams.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {teams.map((team) => (
                <div
                  key={team.id}
                  className="p-4 rounded-lg border border-border bg-card hover:shadow-card-hover transition-shadow"
                >
                  <h3 className="font-semibold text-foreground">{team.name}</h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    Manager: {team.manager_name}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Leader: {team.leader_name || 'Not assigned'}
                  </p>
                  <p className="text-sm text-primary mt-2">
                    {team.member_count} members
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              No teams found. Teams will appear here once managers create them.
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminDashboard;