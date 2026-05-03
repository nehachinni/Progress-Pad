import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { CheckCircle2, XCircle, Clock } from 'lucide-react';

const API_BASE_URL = 'http://localhost:5000/api';

const LeaderApprovals: React.FC = () => {
  const [approvals, setApprovals] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState<number | null>(null);

  useEffect(() => {
    fetchApprovals();
  }, []);

  const fetchApprovals = async () => {
    try {
      const token = localStorage.getItem('progresspad_token');
      const response = await fetch(`${API_BASE_URL}/team-leader/approvals`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      if (data.success) setApprovals(data.data);
    } catch (error) {
      toast.error('Failed to load approvals');
    } finally {
      setLoading(false);
    }
  };

  const handleApproval = async (id: number, status: 'approved' | 'rejected') => {
    setProcessing(id);
    try {
      const token = localStorage.getItem('progresspad_token');
      const response = await fetch(`${API_BASE_URL}/team-leader/approvals/${id}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ status })
      });

      const data = await response.json();
      
      if (data.success) {
        toast.success(`Work ${status} successfully!`);
        fetchApprovals();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error('Failed to process approval');
    } finally {
      setProcessing(null);
    }
  };

  if (loading) return <div className="flex items-center justify-center h-64">Loading...</div>;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Pending Approvals</h1>
        <p className="text-muted-foreground">Review and approve submitted work</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-6">
            <Clock className="w-8 h-8 text-yellow-500 mb-2" />
            <div className="text-2xl font-bold">{approvals.length}</div>
            <p className="text-sm text-muted-foreground">Pending</p>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-4">
        {approvals.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <CheckCircle2 className="w-12 h-12 mx-auto text-green-500 mb-2" />
              <p className="text-muted-foreground">No pending approvals</p>
            </CardContent>
          </Card>
        ) : (
          approvals.map((approval) => (
            <Card key={approval.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-lg">{approval.task_title}</CardTitle>
                    <p className="text-sm text-muted-foreground mt-1">
                      Submitted by: {approval.employee_name}
                    </p>
                  </div>
                  <Badge variant="outline" className="bg-yellow-50">
                    <Clock className="w-3 h-3 mr-1" />
                    Pending
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-medium mb-2">Work Description:</h4>
                  <p className="text-sm text-muted-foreground">{approval.submission_description}</p>
                </div>
                
                <div className="text-sm text-muted-foreground">
                  Submitted: {new Date(approval.submitted_at).toLocaleString()}
                </div>

                <div className="flex gap-2">
                  <Button
                    onClick={() => handleApproval(approval.id, 'approved')}
                    disabled={processing === approval.id}
                    className="bg-green-600 hover:bg-green-700"
                  >
                    <CheckCircle2 className="w-4 h-4 mr-2" />
                    Approve
                  </Button>
                  <Button
                    onClick={() => handleApproval(approval.id, 'rejected')}
                    disabled={processing === approval.id}
                    variant="destructive"
                  >
                    <XCircle className="w-4 h-4 mr-2" />
                    Reject
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
};

export default LeaderApprovals;
