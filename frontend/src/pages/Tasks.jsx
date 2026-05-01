import React, { useState, useEffect } from 'react';
import api from '../api/axiosConfig';
import { useAuth } from '../context/AuthContext';
import { Plus } from 'lucide-react';

const Tasks = () => {
  const { isAdmin } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [projects, setProjects] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newTask, setNewTask] = useState({ title: '', description: '', projectId: '', dueDate: '' });

  useEffect(() => {
    fetchTasks();
    if (isAdmin) fetchProjects();
  }, [isAdmin]);

  const fetchTasks = async () => {
    try {
      const response = await api.get('/tasks');
      setTasks(response.data);
    } catch (err) { console.error(err); }
  };

  const fetchProjects = async () => {
    try {
      const response = await api.get('/projects');
      setProjects(response.data);
    } catch (err) { console.error(err); }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await api.post('/tasks', newTask);
      setIsModalOpen(false);
      setNewTask({ title: '', description: '', projectId: '', dueDate: '' });
      fetchTasks();
    } catch (err) { console.error(err); }
  };

  const updateStatus = async (id, status) => {
    try {
      await api.put(`/tasks/${id}/status`, { status });
      fetchTasks();
    } catch (err) { console.error(err); }
  };

  const renderColumn = (status, title) => {
    const columnTasks = tasks.filter(t => t.status === status);
    return (
      <div className="glass-panel" style={{ flex: 1, padding: '20px', minHeight: '500px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <h3 style={{ margin: 0, paddingBottom: '16px', borderBottom: '1px solid var(--surface-border)', fontSize: '1.1rem' }}>
          {title} <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginLeft: '8px' }}>({columnTasks.length})</span>
        </h3>
        
        {columnTasks.map(task => (
          <div key={task.id} className="glass-card" style={{ padding: '16px' }}>
            <h4 style={{ margin: '0 0 8px 0' }}>{task.title}</h4>
            <p style={{ fontSize: '0.85rem', marginBottom: '12px' }}>{task.description}</p>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Due: {task.dueDate || 'None'}</span>
              
              <select 
                value={task.status} 
                onChange={(e) => updateStatus(task.id, e.target.value)}
                style={{ 
                  background: 'rgba(15, 23, 42, 0.8)', 
                  color: 'var(--text-primary)', 
                  border: '1px solid var(--surface-border)',
                  padding: '4px 8px',
                  borderRadius: '6px',
                  fontSize: '0.8rem',
                  outline: 'none'
                }}
              >
                <option value="TODO">To Do</option>
                <option value="IN_PROGRESS">In Progress</option>
                <option value="DONE">Done</option>
              </select>
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
        <div>
          <h1 style={{ margin: 0 }}>Tasks Board</h1>
          <p>Track progress and update statuses.</p>
        </div>
        {isAdmin && (
          <button className="btn-primary" onClick={() => setIsModalOpen(true)}>
            <Plus size={18} /> New Task
          </button>
        )}
      </div>

      <div style={{ display: 'flex', gap: '24px', alignItems: 'flex-start' }}>
        {renderColumn('TODO', 'To Do')}
        {renderColumn('IN_PROGRESS', 'In Progress')}
        {renderColumn('DONE', 'Completed')}
      </div>

      {isModalOpen && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, backdropFilter: 'blur(4px)' }}>
          <div className="glass-panel" style={{ width: '400px', padding: '32px' }}>
            <h2>Create Task</h2>
            <form onSubmit={handleCreate} style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '20px' }}>
              <div>
                <label>Title</label>
                <input 
                  type="text" 
                  className="input-field" 
                  value={newTask.title} 
                  onChange={e => setNewTask({...newTask, title: e.target.value})} 
                  required 
                />
              </div>
              <div>
                <label>Description</label>
                <textarea 
                  className="input-field" 
                  value={newTask.description} 
                  onChange={e => setNewTask({...newTask, description: e.target.value})} 
                />
              </div>
              <div>
                <label>Project</label>
                <select 
                  className="input-field"
                  value={newTask.projectId}
                  onChange={e => setNewTask({...newTask, projectId: e.target.value})}
                  required
                >
                  <option value="">Select Project</option>
                  {projects.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                </select>
              </div>
              <div>
                <label>Due Date</label>
                <input 
                  type="date" 
                  className="input-field" 
                  value={newTask.dueDate} 
                  onChange={e => setNewTask({...newTask, dueDate: e.target.value})} 
                />
              </div>
              <div style={{ display: 'flex', gap: '12px', marginTop: '10px' }}>
                <button type="button" className="btn-primary" style={{ background: 'transparent', border: '1px solid var(--surface-border)', flex: 1 }} onClick={() => setIsModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn-primary" style={{ flex: 1 }}>Create</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Tasks;
