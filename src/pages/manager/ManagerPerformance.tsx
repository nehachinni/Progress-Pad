// @ts-nocheck
import React, { useEffect, useState } from 'react';

const ManagerPerformance = () => {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);
  const [performanceData, setPerformanceData] = useState<any>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('progresspad_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  useEffect(() => {
    if (user) {
      fetchPerformance();
    }
  }, [user]);

  const fetchPerformance = async () => {
    try {
      setLoading(true);
      
      // Demo data
      setPerformanceData({
        overview: {
          totalTasks: 45,
          completedTasks: 32,
          inProgressTasks: 10,
          pendingTasks: 3,
          avgCompletionTime: '2.5 days'
        },
        teams: [
          {
            id: 1,
            name: 'Alpha Team',
            leader: 'Michael Brown',
            tasksCompleted: 18,
            tasksTotal: 22,
            efficiency: 85,
            avgResponseTime: '2 hours'
          },
          {
            id: 2,
            name: 'Beta Team',
            leader: 'Sarah Wilson',
            tasksCompleted: 14,
            tasksTotal: 23,
            efficiency: 72,
            avgResponseTime: '4 hours'
          }
        ],
        topPerformers: [
          { name: 'Alice Johnson', tasks: 12, rating: 4.8 },
          { name: 'Bob Smith', tasks: 10, rating: 4.6 },
          { name: 'Charlie Davis', tasks: 9, rating: 4.5 }
        ]
      });
      
      setLoading(false);
    } catch (error) {
      console.error('Error fetching performance:', error);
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
          <p style={{ marginTop: '16px', color: '#6b7280' }}>Loading performance data...</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: '24px' }}>
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>

      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '30px', fontWeight: 'bold', marginBottom: '8px' }}>Performance</h1>
        <p style={{ color: '#6b7280' }}>Team performance metrics</p>
      </div>

      {/* Overview Stats */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
        gap: '16px',
        marginBottom: '24px'
      }}>
        <div style={{ 
          padding: '16px', 
          background: 'white', 
          border: '1px solid #e5e7eb', 
          borderRadius: '8px',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
        }}>
          <p style={{ fontSize: '14px', color: '#6b7280', marginBottom: '4px' }}>Total Tasks</p>
          <p style={{ fontSize: '28px', fontWeight: 'bold' }}>{performanceData?.overview.totalTasks}</p>
        </div>

        <div style={{ 
          padding: '16px', 
          background: 'white', 
          border: '1px solid #e5e7eb', 
          borderRadius: '8px',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
        }}>
          <p style={{ fontSize: '14px', color: '#6b7280', marginBottom: '4px' }}>Completed</p>
          <p style={{ fontSize: '28px', fontWeight: 'bold', color: '#22c55e' }}>{performanceData?.overview.completedTasks}</p>
        </div>

        <div style={{ 
          padding: '16px', 
          background: 'white', 
          border: '1px solid #e5e7eb', 
          borderRadius: '8px',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
        }}>
          <p style={{ fontSize: '14px', color: '#6b7280', marginBottom: '4px' }}>In Progress</p>
          <p style={{ fontSize: '28px', fontWeight: 'bold', color: '#3b82f6' }}>{performanceData?.overview.inProgressTasks}</p>
        </div>

        <div style={{ 
          padding: '16px', 
          background: 'white', 
          border: '1px solid #e5e7eb', 
          borderRadius: '8px',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
        }}>
          <p style={{ fontSize: '14px', color: '#6b7280', marginBottom: '4px' }}>Pending</p>
          <p style={{ fontSize: '28px', fontWeight: 'bold', color: '#f59e0b' }}>{performanceData?.overview.pendingTasks}</p>
        </div>

        <div style={{ 
          padding: '16px', 
          background: 'white', 
          border: '1px solid #e5e7eb', 
          borderRadius: '8px',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
        }}>
          <p style={{ fontSize: '14px', color: '#6b7280', marginBottom: '4px' }}>Avg Completion Time</p>
          <p style={{ fontSize: '28px', fontWeight: 'bold' }}>{performanceData?.overview.avgCompletionTime}</p>
        </div>
      </div>

      {/* Team Performance */}
      <div style={{ 
        padding: '20px', 
        background: 'white', 
        border: '1px solid #e5e7eb', 
        borderRadius: '8px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
        marginBottom: '24px'
      }}>
        <h2 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '16px' }}>Team Performance</h2>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {performanceData?.teams.map((team: any) => (
            <div 
              key={team.id}
              style={{ 
                padding: '16px', 
                border: '1px solid #e5e7eb', 
                borderRadius: '8px',
                background: '#fafafa'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '12px' }}>
                <div>
                  <h3 style={{ fontWeight: '600', fontSize: '16px', marginBottom: '4px' }}>{team.name}</h3>
                  <p style={{ fontSize: '14px', color: '#6b7280' }}>Leader: {team.leader}</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ 
                    display: 'inline-block',
                    padding: '4px 12px',
                    borderRadius: '12px',
                    fontSize: '14px',
                    fontWeight: '600',
                    background: team.efficiency >= 80 ? '#dcfce7' : '#fef3c7',
                    color: team.efficiency >= 80 ? '#16a34a' : '#d97706'
                  }}>
                    {team.efficiency}% Efficiency
                  </div>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '12px' }}>
                <div>
                  <p style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>Tasks Completed</p>
                  <p style={{ fontSize: '18px', fontWeight: '600' }}>{team.tasksCompleted} / {team.tasksTotal}</p>
                </div>
                <div>
                  <p style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>Avg Response Time</p>
                  <p style={{ fontSize: '18px', fontWeight: '600' }}>{team.avgResponseTime}</p>
                </div>
                <div>
                  <p style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>Completion Rate</p>
                  <p style={{ fontSize: '18px', fontWeight: '600' }}>{Math.round((team.tasksCompleted / team.tasksTotal) * 100)}%</p>
                </div>
              </div>

              {/* Progress Bar */}
              <div style={{ 
                width: '100%', 
                height: '8px', 
                background: '#e5e7eb', 
                borderRadius: '4px',
                overflow: 'hidden'
              }}>
                <div 
                  style={{ 
                    height: '100%', 
                    background: team.efficiency >= 80 ? '#22c55e' : '#f59e0b',
                    borderRadius: '4px',
                    width: `${(team.tasksCompleted / team.tasksTotal) * 100}%`,
                    transition: 'width 0.3s ease'
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Top Performers */}
      <div style={{ 
        padding: '20px', 
        background: 'white', 
        border: '1px solid #e5e7eb', 
        borderRadius: '8px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
      }}>
        <h2 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '16px' }}>🏆 Top Performers</h2>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {performanceData?.topPerformers.map((performer: any, index: number) => (
            <div 
              key={index}
              style={{ 
                padding: '12px 16px', 
                border: '1px solid #e5e7eb', 
                borderRadius: '8px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                background: index === 0 ? '#fef3c7' : 'white'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  background: index === 0 ? '#f59e0b' : index === 1 ? '#6b7280' : '#cd7f32',
                  color: 'white',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 'bold',
                  fontSize: '14px'
                }}>
                  {index + 1}
                </div>
                <div>
                  <p style={{ fontWeight: '600', fontSize: '15px' }}>{performer.name}</p>
                  <p style={{ fontSize: '13px', color: '#6b7280' }}>{performer.tasks} tasks completed</p>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <span style={{ fontSize: '18px' }}>⭐</span>
                <span style={{ fontSize: '16px', fontWeight: '600' }}>{performer.rating}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ManagerPerformance;