import React, { useEffect, useState } from 'react';
import { CheckCircle, AlertTriangle, XCircle, X } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import './Toast.css';

const icons = {
    success: <CheckCircle className="toast-icon-svg" />,
    warning: <AlertTriangle className="toast-icon-svg" />,
    error: <XCircle className="toast-icon-svg" />,
};

const titles = {
    success: 'Thành công',
    warning: 'Cảnh báo',
    error: 'Lỗi',
};

const Toast = ({ type = 'success', message, onClose, duration = 3000 }) => {
    const [isExiting, setIsExiting] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            handleClose();
        }, duration);

        return () => clearTimeout(timer);
    }, [duration]);

    const handleClose = () => {
        setIsExiting(true);
        setTimeout(() => {
            onClose();
        }, 300); // Match CSS animation duration
    };

    return (
        <div className={twMerge(clsx('toast', `toast-${type}`, isExiting && 'exit'))}>
            <div className="toast-icon">
                {icons[type]}
            </div>
            <div className="toast-content">
                <div className="toast-title">{titles[type]}</div>
                <div className="toast-message">{message}</div>
            </div>
            <button className="toast-close" onClick={handleClose} aria-label="Close">
                <X size={18} />
            </button>
        </div>
    );
};

export default Toast;
