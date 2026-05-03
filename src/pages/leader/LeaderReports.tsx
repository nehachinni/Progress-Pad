import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import { FileText, CheckSquare, Clock, AlertCircle } from 'lucide-react';

const API_BASE_URL = 'http://localhost:5000/api';

const LeaderReports: React.FC = () => {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      const token = localStorage.getItem('progresspad_token');
      const response = await fetch(`${API_BASE_URL}/team-leader/reports`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      if (data.success) setStats(data.data);
    } catch (error) {
      toast.error('Failed to load reports');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="flex items-center justify-center h-64">Loading...</div>;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Reports</h1>
        <p className="text-muted-foreground">Team performance reports</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <FileText className="w-8 h-8 text-primary mb-2" />
            <div className="text-2xl font-bold">{stats?.total_tasks || 0}</div>
            <p className="text-sm text-muted-foreground">Total Tasks</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <CheckSquare className="w-8 h-8 text-green-500 mb-2" />
            <div className="text-2xl font-bold">{stats?.completed_tasks || 0}</div>
            <p className="text-sm text-muted-foreground">Completed</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <Clock className="w-8 h-8 text-blue-500 mb-2" />
            <div className="text-2xl font-bold">{stats?.in_progress_tasks || 0}</div>
            <p className="text-sm text-muted-foreground">In Progress</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <AlertCircle className="w-8 h-8 text-yellow-500 mb-2" />
            <div className="text-2xl font-bold">{stats?.pending_tasks || 0}</div>
            <p className="text-sm text-muted-foreground">Pending</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default LeaderReports;