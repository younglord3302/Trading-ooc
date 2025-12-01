import React, { useContext } from 'react';
import NotificationContext from '../contexts/NotificationContext';

const NotificationContainer = () => {
  const context = useContext(NotificationContext);
  const { notifications, removeNotification } = context;

  if (notifications.length === 0) return null;

  return (
    <div className="fixed top-4 right-4 z-50 max-w-sm space-y-2">
      {notifications.map(notification => (
        <NotificationItem
          key={notification.id}
          notification={notification}
          onClose={() => removeNotification(notification.id)}
        />
      ))}
    </div>
  );
};

const NotificationItem = ({ notification, onClose }) => {
  const getIcon = (type) => {
    switch (type) {
      case 'success':
        return '✅';
      case 'error':
        return '❌';
      case 'warning':
        return '⚠️';
      default:
        return 'ℹ️';
    }
  };

  const getTypeClasses = (type) => {
    const baseClasses = 'flex items-start gap-3 p-4 rounded-lg shadow-lg border min-w-[300px] max-w-[400px]';

    switch (type) {
      case 'success':
        return `${baseClasses} bg-green-50 border-green-200 text-green-800`;
      case 'error':
        return `${baseClasses} bg-red-50 border-red-200 text-red-800`;
      case 'warning':
        return `${baseClasses} bg-yellow-50 border-yellow-200 text-yellow-800`;
      default:
        return `${baseClasses} bg-blue-50 border-blue-200 text-blue-800`;
    }
  };

  return (
    <div className={getTypeClasses(notification.type)}>
      <span className="text-xl flex-shrink-0">
        {getIcon(notification.type)}
      </span>
      <div className="flex-1 text-sm leading-relaxed">
        {notification.message}
      </div>
      <button
        onClick={onClose}
        className="text-xl cursor-pointer opacity-70 hover:opacity-100 p-0 bg-transparent border-none flex-shrink-0"
      >
        ×
      </button>
    </div>
  );
};

export { NotificationContainer, NotificationItem };
export default NotificationContainer;
