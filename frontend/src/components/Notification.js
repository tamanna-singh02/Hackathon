import React, { useEffect } from 'react';
import { CheckCircle, XCircle, Info, X } from 'lucide-react';
import './Notification.css';

const Notification = ({ notification, onClose }) => {
  useEffect(() => {
    if (notification) {
      const timer = setTimeout(onClose, 5000);
      return () => clearTimeout(timer);
    }
  }, [notification, onClose]);

  if (!notification) return null;

  const getIcon = () => {
    switch (notification.type) {
      case 'success':
        return <CheckCircle size={20} />;
      case 'error':
        return <XCircle size={20} />;
      default:
        return <Info size={20} />;
    }
  };

  const getClassName = () => {
    return `notification notification-${notification.type}`;
  };

  return (
    <div className={getClassName()}>
      <div className="notification-content">
        {getIcon()}
        <span>{notification.message}</span>
      </div>
      <button onClick={onClose} className="notification-close">
        <X size={16} />
      </button>
    </div>
  );
};

export default Notification;