import { create } from 'zustand';

const useToastStore = create((set) => ({
    toasts: [],
    addToast: (toast) =>
        set((state) => ({
            toasts: [...state.toasts, { ...toast, id: Date.now() }]
        })),
    removeToast: (id) =>
        set((state) => ({
            toasts: state.toasts.filter((t) => t.id !== id)
        })),
}));

export const useToast = () => {
    const addToast = useToastStore((state) => state.addToast);

    const toast = {
        success: (message) => addToast({ type: 'success', message }),
        warning: (message) => addToast({ type: 'warning', message }),
        error: (message) => addToast({ type: 'error', message }),
    };

    return { toast, toasts: useToastStore((state) => state.toasts), removeToast: useToastStore((state) => state.removeToast) };
};

export default useToastStore;
