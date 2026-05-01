import React, { useState, useEffect } from 'react';
import api from '../api/axiosConfig';
import { useAuth } from '../context/AuthContext';
import { CheckCircle2, Clock, AlertCircle } from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  
  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const response = await api.get('/tasks');
        setTasks(response.data);
      } catch (err) {
        console.error("Failed to load dashboard data");
      }
    };
    fetchDashboardData();
  }, []);

  const todoCount = tasks.filter(t => t.status === 'TODO').length;
  const progressCount = tasks.filter(t => t.status === 'IN_PROGRESS').length;
  const doneCount = tasks.filter(t => t.status === 'DONE').length;

  return (
    <div>
      <header style={{ marginBottom: '40px' }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '8px' }}>Hello, {user.name.split(' ')[0]} 👋</h1>
        <p>Here's an overview of your tasks and projects.</p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px', marginBottom: '40px' }}>
        <div className="glass-card" style={{ padding: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
            <div style={{ padding: '12px', background: 'rgba(245, 158, 11, 0.1)', color: 'var(--warning)', borderRadius: '12px' }}>
              <AlertCircle size={24} />
            </div>
            <div>
              <p style={{ margin: 0, fontSize: '0.9rem' }}>To Do</p>
              <h2 style={{ margin: 0, fontSize: '1.8rem' }}>{todoCount}</h2>
            </div>
          </div>
        </div>

        <div className="glass-card" style={{ padding: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
            <div style={{ padding: '12px', background: 'rgba(99, 102, 241, 0.1)', color: 'var(--primary-color)', borderRadius: '12px' }}>
              <Clock size={24} />
            </div>
            <div>
              <p style={{ margin: 0, fontSize: '0.9rem' }}>In Progress</p>
              <h2 style={{ margin: 0, fontSize: '1.8rem' }}>{progressCount}</h2>
            </div>
          </div>
        </div>

        <div className="glass-card" style={{ padding: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
            <div style={{ padding: '12px', background: 'rgba(34, 197, 94, 0.1)', color: 'var(--success)', borderRadius: '12px' }}>
              <CheckCircle2 size={24} />
            </div>
            <div>
              <p style={{ margin: 0, fontSize: '0.9rem' }}>Completed</p>
              <h2 style={{ margin: 0, fontSize: '1.8rem' }}>{doneCount}</h2>
            </div>
          </div>
        </div>
      </div>

      <div>
        <h3>Recent Tasks</h3>
        <div className="glass-panel" style={{ marginTop: '16px', overflow: 'hidden' }}>
          {tasks.length === 0 ? (
             <p style={{ padding: '24px', textAlign: 'center' }}>No tasks found.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {tasks.slice(0, 5).map(task => (
                <div key={task.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 24px', borderBottom: '1px solid var(--surface-border)' }}>
                  <div>
                    <h4 style={{ margin: '0 0 4px 0', color: 'var(--text-primary)' }}>{task.title}</h4>
                    <p style={{ margin: 0, fontSize: '0.85rem' }}>Due: {task.dueDate || 'No date'}</p>
                  </div>
                  <span className={`badge badge-${task.status.toLowerCase().replace('_', '')}`}>{task.status.replace('_', ' ')}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
