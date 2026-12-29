import { useCallback, useEffect, useState } from "react";

function read<T>(key: string, fallback: T): T {
    try {
        const raw = window.localStorage.getItem(key);
        return raw === null ? fallback : (JSON.parse(raw) as T);
    } catch {
        return fallback;
    }
}

/** useState that persists to localStorage and stays in sync across browser tabs. */
export function useLocalStorage<T>(key: string, fallback: T) {
    const [value, setValue] = useState<T>(() => read(key, fallback));

    useEffect(() => {
        try {
            window.localStorage.setItem(key, JSON.stringify(value));
        } catch {
            // Storage may be full or disabled (private mode); the app keeps working in memory.
        }
    }, [key, value]);

    useEffect(() => {
        const onStorage = (event: StorageEvent) => {
            if (event.key === key) setValue(read(key, fallback));
        };
        window.addEventListener("storage", onStorage);
        return () => window.removeEventListener("storage", onStorage);
    }, [key, fallback]);

    const update = useCallback((next: T | ((prev: T) => T)) => setValue(next), []);
    return [value, update] as const;
}
