import { useState, useEffect } from 'react';

export function useLocalStorage(key, initialValue) {
    // 1. read on load
    const [value, setValue] = useState(() => {
        try {
            const saved = window.localStorage.getItem(key);
            return saved !== null ? JSON.parse(saved) : initialValue;
        } catch {
            return initialValue;
        }
    });

    // 2. autosave on changes
    useEffect(() => {
        try {
            window.localStorage.setItem(key, JSON.stringify(value));
        } catch (err) {
            console.error('Storage error:', err);
        }
    }, [key, value]);

    // 3. like on useState
    return [value, setValue];
}