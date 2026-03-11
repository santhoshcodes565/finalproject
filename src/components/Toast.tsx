import { useEffect } from 'react';
import { motion } from 'motion/react';

interface ToastProps {
    message: string;
    type?: 'success' | 'error' | 'info';
    onClose: () => void;
}

export const Toast = ({ message, type = 'success', onClose }: ToastProps) => {
    useEffect(() => {
        const timer = setTimeout(onClose, 3000);
        return () => clearTimeout(timer);
    }, [onClose]);

    const colors = {
        success: 'bg-[#1A3C2E] text-white',
        error: 'bg-[#E85D3A] text-white',
        info: 'bg-[#E8A027] text-white',
    };

    const icons = {
        success: '✓',
        error: '✗',
        info: 'ℹ',
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className={`fixed bottom-6 right-6 z-[100] ${colors[type]} rounded-2xl px-6 py-4 shadow-xl flex items-center gap-3`}
        >
            <span className="text-lg">{icons[type]}</span>
            <p className="font-medium text-sm">{message}</p>
            <button
                onClick={onClose}
                className="ml-2 opacity-70 hover:opacity-100 text-lg"
            >
                ×
            </button>
        </motion.div>
    );
};
