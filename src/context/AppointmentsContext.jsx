import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { fetchAppointments, updateStatus } from '../services/googleSheets.js';

const AppointmentsContext = createContext(null);

export function AppointmentsProvider({ children }) {
  const [appointments, setAppointments] = useState([]);
  const [source, setSource] = useState('demo');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { appointments: data, source: src } = await fetchAppointments();
      setAppointments(data || []);
      setSource(src);
    } catch (e) {
      setError(e.message || 'Unable to load appointments.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const changeStatus = useCallback(
    async (appointmentId, status) => {
      await updateStatus(appointmentId, status);
      setAppointments((prev) =>
        prev.map((a) => (a.appointmentId === appointmentId ? { ...a, status } : a)),
      );
    },
    [],
  );

  const value = {
    appointments,
    source,
    loading,
    error,
    refresh,
    changeStatus,
  };

  return <AppointmentsContext.Provider value={value}>{children}</AppointmentsContext.Provider>;
}

export const useAppointments = () => {
  const ctx = useContext(AppointmentsContext);
  if (!ctx) throw new Error('useAppointments must be used within AppointmentsProvider');
  return ctx;
};
