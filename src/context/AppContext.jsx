import React, { createContext, useContext, useState, useEffect } from 'react';
import { MOCK_TASKS, MOCK_ALERTS, MOCK_USER } from '../data/mockData';

const AppContext = createContext();

export const useAppContext = () => useContext(AppContext);

export const AppProvider = ({ children }) => {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('resqmate_tasks');
    return saved ? JSON.parse(saved) : MOCK_TASKS;
  });
  
  const [alerts, setAlerts] = useState(MOCK_ALERTS);
  
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('resqmate_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  // Simulated async loading — skeleton loaders show for ~800 ms on first mount
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(t);
  }, []);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('resqmate_tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('resqmate_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('resqmate_user');
    }
  }, [user]);

  const login = (role, userData = {}) => {
    const baseUser = { ...MOCK_USER, ...userData, role };
    // If NGO, set verification status
    if (role === 'ngo') {
      baseUser.isVerified = userData.isVerified ?? false;
    }
    setUser(baseUser);
  };

  const logout = () => {
    setUser(null);
  };

  const createTask = (taskData) => {
    const newTask = {
      ...taskData,
      id: `t${Date.now()}`,
      status: 'available',
      volunteersAssigned: 0,
      assignedVolunteers: [],
      createdAt: new Date().toISOString()
    };
    setTasks(prev => [newTask, ...prev]);
  };

  const deleteTask = (taskId) => {
    setTasks(prev => prev.filter(t => t.id !== taskId));
  };

  const applyToTask = (taskId) => {
    if (!user || user.role !== 'volunteer') return;
    
    setTasks(prev => prev.map(t => {
      if (t.id === taskId) {
        return {
          ...t,
          status: 'accepted',
          volunteersAssigned: t.volunteersAssigned + 1,
          assignedVolunteers: [...(t.assignedVolunteers || []), user.id]
        };
      }
      return t;
    }));
  };

  const completeTask = (taskId, proofImage) => {
    setTasks(prev => prev.map(t => {
      if (t.id === taskId) {
        return { ...t, status: 'completed', proofImage };
      }
      return t;
    }));
  };

  const verifyTaskQR = (taskId, volunteerId) => {
    setTasks(prev => prev.map(t => {
      if (t.id === taskId) {
        return { ...t, status: 'verified' };
      }
      return t;
    }));

    // Award points if the current user is the volunteer being verified
    // In a real app, this would update the verified volunteer's record in DB
    if (user && user.id === volunteerId) {
      const task = tasks.find(t => t.id === taskId);
      const points = task?.points || 100;
      setUser(prev => ({
        ...prev,
        points: prev.points + points,
        completedTasks: prev.completedTasks + 1
      }));
    }
  };

  const updateTaskStatus = (taskId, newStatus) => {
    setTasks(prev => prev.map(t => t.id === taskId ? { ...t, status: newStatus } : t));
  };

  const dismissAlert = (alertId) => {
    setAlerts(prev => prev.map(a => a.id === alertId ? { ...a, read: true } : a));
  };

  return (
    <AppContext.Provider value={{ 
       tasks, alerts, user, setUser, loading,
       login, logout, applyToTask, completeTask, verifyTaskQR, updateTaskStatus, createTask, deleteTask, dismissAlert
    }}>
      {children}
    </AppContext.Provider>
  );
};
