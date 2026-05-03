// @ts-nocheck
import React, { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';

const ManagerDashboard = () => {
  const { user } = useAuth();
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchDashboard();
    }
  }, [user]);

  const fetchDashboard = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('progresspad_token');
      
      const response = await fetch('http://localhost:5000/api/manager/dashboard', {
        headers: {
          'Authorization': 'Bearer ' + token
        }
      });

      if (!response.ok) {
        throw new Error('API returned status ' + response.status);
      }

      const result = await response.json();
      
      if (result.success) {
        console.log('✅ Dashboard data loaded:', result.data);
        setDashboardData(result.data);
      } else {
        console.error('❌ API returned error:', result.message);
        // Set empty data structure
        setDashboardData({
          totalTeams: 0,
          totalLeaders: 0,
          totalMembers: 0,
          completedTasks: 0,
          teams: [],
          recentWork: []
        });
      }
    } catch (error) {
      console.error('❌ Error loading dashboard:', error);
      // Set empty data structure so page still renders
      setDashboardData({
        totalTeams: 0,
        totalLeaders: 0,
        totalMembers: 0,
        completedTasks: 0,
        teams: [],
        recentWork: []
      });
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '400px' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ 
            width: '48px', 
            height: '48px', 
            border: '3px solid #e5e7eb', 
            borderTop: '3px solid #3b82f6',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            margin: '0 auto'
          }}></div>
          <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); }}`}</style>
          <p style={{ marginTop: '16px', color: '#6b7280' }}>Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (!dashboardData) {
    return (
      <div style={{ padding: '24px' }}>
        <p>No data available. Please try refreshing the page.</p>
      </div>
    );
  }

  return (
    <div style={{ padding: '24px' }}>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '30px', fontWeight: 'bold', marginBottom: '8px' }}>Manager Dashboard</h1>
        <p style={{ color: '#6b7280' }}>Welcome back, {user?.name}!</p>
      </div>

      {/* Stats Grid */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
        gap: '24px',
        marginBottom: '24px'
      }}>
        <div style={{ 
          padding: '20px', 
          background: 'white', 
          border: '1px solid #e5e7eb', 
          borderRadius: '8px',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
            <h3 style={{ fontSize: '14px', color: '#6b7280' }}>Total Teams</h3>
            <div style={{ fontSize: '24px' }}>👥</div>
          </div>
          <p style={{ fontSize: '32px', fontWeight: 'bold', margin: 0 }}>{dashboardData.totalTeams || 0}</p>
        </div>

        <div style={{ 
          padding: '20px', 
          background: 'white', 
          border: '1px solid #e5e7eb', 
          borderRadius: '8px',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
            <h3 style={{ fontSize: '14px', color: '#6b7280' }}>Team Leaders</h3>
            <div style={{ fontSize: '24px' }}>💼</div>
          </div>
          <p style={{ fontSize: '32px', fontWeight: 'bold', margin: 0 }}>{dashboardData.totalLeaders || 0}</p>
        </div>

        <div style={{ 
          padding: '20px', 
          background: 'white', 
          border: '1px solid #e5e7eb', 
          borderRadius: '8px',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
            <h3 style={{ fontSize: '14px', color: '#6b7280' }}>Team Members</h3>
            <div style={{ fontSize: '24px' }}>👤</div>
          </div>
          <p style={{ fontSize: '32px', fontWeight: 'bold', margin: 0 }}>{dashboardData.totalMembers || 0}</p>
        </div>

        <div style={{ 
          padding: '20px', 
          background: 'white', 
          border: '1px solid #e5e7eb', 
          borderRadius: '8px',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
            <h3 style={{ fontSize: '14px', color: '#6b7280' }}>Completed Tasks</h3>
            <div style={{ fontSize: '24px' }}>📈</div>
          </div>
          <p style={{ fontSize: '32px', fontWeight: 'bold', margin: 0 }}>{dashboardData.completedTasks || 0}</p>
        </div>
      </div>

      {/* My Teams */}
      <div style={{ 
        padding: '20px', 
        background: 'white', 
        border: '1px solid #e5e7eb', 
        borderRadius: '8px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
        marginBottom: '24px'
      }}>
        <h2 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '16px' }}>
          My Teams {dashboardData.teams && dashboardData.teams.length > 0 ? `(${dashboardData.teams.length})` : ''}
        </h2>
        
        {!dashboardData.teams || dashboardData.teams.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '32px', color: '#6b7280' }}>
            <p style={{ fontSize: '48px', marginBottom: '8px' }}>📋</p>
            <p>No teams found</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {dashboardData.teams.map((team) => (
              <div 
                key={team.id}
                style={{ 
                  padding: '16px', 
                  border: '1px solid #e5e7eb', 
                  borderRadius: '8px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  cursor: 'pointer',
                  transition: 'background 0.2s'
                }}
                onMouseOver={(e) => e.currentTarget.style.background = '#f9fafb'}
                onMouseOut={(e) => e.currentTarget.style.background = 'white'}
              >
                <div>
                  <h3 style={{ fontWeight: '600', marginBottom: '4px', margin: '0 0 4px 0' }}>{team.name}</h3>
                  <p style={{ fontSize: '14px', color: '#6b7280', margin: 0 }}>
                    Leader: {team.leader_name || 'Not assigned'} • {team.member_count || 0} members
                  </p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '14px', fontWeight: '500', marginBottom: '4px' }}>
                    {team.completion_rate || 0}% Complete
                  </div>
                  <div style={{ 
                    width: '96px', 
                    height: '8px', 
                    background: '#e5e7eb', 
                    borderRadius: '4px',
                    overflow: 'hidden'
                  }}>
                    <div 
                      style={{ 
                        height: '100%', 
                        background: '#3b82f6', 
                        borderRadius: '4px',
                        width: (team.completion_rate || 0) + '%'
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Recent Work Assignments */}
      <div style={{ 
        padding: '20px', 
        background: 'white', 
        border: '1px solid #e5e7eb', 
        borderRadius: '8px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
        marginBottom: '24px'
      }}>
        <h2 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '16px' }}>
          Recent Work Assignments {dashboardData.recentWork && dashboardData.recentWork.length > 0 ? `(${dashboardData.recentWork.length})` : ''}
        </h2>
        
        {!dashboardData.recentWork || dashboardData.recentWork.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '32px', color: '#6b7280' }}>
            <p>No work assignments yet</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {dashboardData.recentWork.map((work) => (
              <div 
                key={work.id}
                style={{ 
                  padding: '12px', 
                  border: '1px solid #e5e7eb', 
                  borderRadius: '8px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}
              >
                <div>
                  <h4 style={{ fontWeight: '500', marginBottom: '4px', margin: '0 0 4px 0' }}>{work.title}</h4>
                  <p style={{ fontSize: '14px', color: '#6b7280', margin: 0 }}>
                    Assigned to: {work.assigned_to}
                  </p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span style={{
                    display: 'inline-block',
                    padding: '4px 10px',
                    borderRadius: '12px',
                    fontSize: '12px',
                    fontWeight: '500',
                    background: work.status === 'completed' ? '#dcfce7' : 
                               work.status === 'in-progress' ? '#dbeafe' : '#fef3c7',
                    color: work.status === 'completed' ? '#16a34a' :
                           work.status === 'in-progress' ? '#2563eb' : '#d97706'
                  }}>
                    {work.status}
                  </span>
                  <p style={{ fontSize: '12px', color: '#6b7280', marginTop: '4px', margin: '4px 0 0 0' }}>
                    Due: {new Date(work.deadline).toLocaleDateString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div style={{ 
        padding: '20px', 
        background: 'white', 
        border: '1px solid #e5e7eb', 
        borderRadius: '8px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
      }}>
        <h2 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '16px' }}>Quick Actions</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px' }}>
          <button 
            onClick={() => window.location.href = '/manager/teams'}
            style={{
              padding: '12px 24px',
              background: '#3b82f6',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              fontSize: '14px',
              fontWeight: '500',
              cursor: 'pointer',
              transition: 'background 0.2s'
            }}
            onMouseOver={(e) => e.currentTarget.style.background = '#2563eb'}
            onMouseOut={(e) => e.currentTarget.style.background = '#3b82f6'}
          >
            Manage Teams
          </button>
          <button 
            onClick={() => window.location.href = '/manager/assign-work'}
            style={{
              padding: '12px 24px',
              background: 'white',
              color: '#3b82f6',
              border: '1px solid #3b82f6',
              borderRadius: '6px',
              fontSize: '14px',
              fontWeight: '500',
              cursor: 'pointer',
              transition: 'background 0.2s'
            }}
            onMouseOver={(e) => e.currentTarget.style.background = '#f0f9ff'}
            onMouseOut={(e) => e.currentTarget.style.background = 'white'}
          >
            Assign Work
          </button>
          <button 
            onClick={() => window.location.href = '/manager/performance'}
            style={{
              padding: '12px 24px',
              background: 'white',
              color: '#3b82f6',
              border: '1px solid #3b82f6',
              borderRadius: '6px',
              fontSize: '14px',
              fontWeight: '500',
              cursor: 'pointer',
              transition: 'background 0.2s'
            }}
            onMouseOver={(e) => e.currentTarget.style.background = '#f0f9ff'}
            onMouseOut={(e) => e.currentTarget.style.background = 'white'}
          >
            View Performance
          </button>
        </div>
      </div>
    </div>
  );
};

export default ManagerDashboard;