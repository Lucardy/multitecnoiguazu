import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import './Notification.css';

const NotificationContext = createContext(null);

export const NotificationProvider = ({ children }) => {
    const [notifications, setNotifications] = useState([]);

    const remove = useCallback((id) => {
        setNotifications((prev) => prev.filter((n) => n.id !== id));
    }, []);

    const notify = useCallback((message, { type = 'success', duration = 3000 } = {}) => {
        const id = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
        setNotifications((prev) => [...prev, { id, message, type }]);
        if (duration > 0) {
            setTimeout(() => remove(id), duration);
        }
    }, [remove]);

    const value = useMemo(() => ({ notify }), [notify]);

    return (
        <NotificationContext.Provider value={value}>
            {children}
            <div className="notif-container">
                {notifications.map((n) => (
                    <div key={n.id} className={`notif notif-${n.type}`} onClick={() => remove(n.id)}>
                        {n.message}
                    </div>
                ))}
            </div>
        </NotificationContext.Provider>
    );
};

export const useNotification = () => {
    const ctx = useContext(NotificationContext);
    if (!ctx) throw new Error('useNotification debe usarse dentro de NotificationProvider');
    return ctx;
};


