import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { DataTable, Column } from '@/components/ui/data-table';
import { Plus, Trash2, Mail } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

const API_BASE_URL = 'http://localhost:5000/api';

const ViewManagers: React.FC = () => {
  const navigate = useNavigate();
  const [managers, setManagers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    fetchManagers();
  }, []);

  const fetchManagers = async () => {
    try {
      const token = localStorage.getItem('progresspad_token');
      const response = await fetch(`${API_BASE_URL}/admin/managers`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      if (data.success) {
        setManagers(data.data);
      }
    } catch (error) {
      console.error('Error fetching managers:', error);
      toast.error('Failed to load managers');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    
    setDeleting(true);
    try {
      const token = localStorage.getItem('progresspad_token');
      const response = await fetch(`${API_BASE_URL}/admin/managers/${deleteId}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      
      if (data.success) {
        toast.success('Manager deleted successfully');
        fetchManagers(); // Refresh list
      } else {
        toast.error(data.message || 'Failed to delete manager');
      }
    } catch (error) {
      console.error('Error deleting manager:', error);
      toast.error('Failed to delete manager');
    } finally {
      setDeleting(false);
      setDeleteId(null);
    }
  };

  const columns: Column<any>[] = [
    { key: 'name', header: 'Name' },
    { 
      key: 'email', 
      header: 'Email',
      render: (manager) => (
        <div className="flex items-center gap-2">
          <Mail className="w-4 h-4 text-muted-foreground" />
          <span>{manager.email}</span>
        </div>
      )
    },
    {
      key: 'team_count',
      header: 'Teams',
      render: (manager) => (
        <span className="font-medium">{manager.team_count} team{manager.team_count !== 1 ? 's' : ''}</span>
      )
    },
    {
      key: 'created_at',
      header: 'Joined',
      render: (manager) => new Date(manager.created_at).toLocaleDateString()
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (manager) => (
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setDeleteId(manager.id)}
          className="text-destructive hover:text-destructive hover:bg-destructive/10"
        >
          <Trash2 className="w-4 h-4" />
        </Button>
      )
    }
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-muted-foreground">Loading managers...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">All Managers</h1>
          <p className="text-muted-foreground">Manage your organization's managers</p>
        </div>
        <Button onClick={() => navigate('/admin/add-manager')}>
          <Plus className="w-4 h-4 mr-2" />
          Add Manager
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Managers List ({managers.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {managers.length > 0 ? (
            <DataTable columns={columns} data={managers} />
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground mb-4">No managers found</p>
              <Button onClick={() => navigate('/admin/add-manager')}>
                <Plus className="w-4 h-4 mr-2" />
                Add Your First Manager
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Manager?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete the manager and all their associated data. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={deleting}>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} disabled={deleting} className="bg-destructive hover:bg-destructive/90">
              {deleting ? 'Deleting...' : 'Delete'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default ViewManagers;