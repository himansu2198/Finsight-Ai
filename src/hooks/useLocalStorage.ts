import { useState, useEffect, useCallback, Dispatch, SetStateAction } from 'react';

/**
 * Custom hook to sync state with localStorage
 * Automatically saves to localStorage on change and loads on mount
 * 
 * @template T - Type of the stored value
 * @param {string} key - localStorage key
 * @param {T} initialValue - Initial value if key doesn't exist
 * @returns {[T, Dispatch<SetStateAction<T>>, () => void]} - [storedValue, setValue, removeValue]
 * 
 * @example
 * const [name, setName] = useLocalStorage('user-name', 'Anonymous');
 * const [theme, setTheme] = useLocalStorage<'light' | 'dark'>('theme', 'dark');
 * const [settings, setSettings] = useLocalStorage({ notifications: true });
 */
export function useLocalStorage<T>(
  key: string,
  initialValue: T
): [T, Dispatch<SetStateAction<T>>, () => void] {
  // State to store our value
  // Pass initial state function to useState so logic is only executed once
  const [storedValue, setStoredValue] = useState<T>(() => {
    if (typeof window === 'undefined') {
      return initialValue;
    }

    try {
      // Get from localStorage by key
      const item = window.localStorage.getItem(key);
      
      // Parse stored json or if none return initialValue
      return item ? (JSON.parse(item) as T) : initialValue;
    } catch (error) {
      // If error also return initialValue
      console.error(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  // Return a wrapped version of useState's setter function that
  // persists the new value to localStorage
  const setValue: Dispatch<SetStateAction<T>> = useCallback(
    (value) => {
      try {
        // Allow value to be a function so we have same API as useState
        const valueToStore = value instanceof Function ? value(storedValue) : value;
        
        // Save state
        setStoredValue(valueToStore);
        
        // Save to localStorage
        if (typeof window !== 'undefined') {
          window.localStorage.setItem(key, JSON.stringify(valueToStore));
        }
      } catch (error) {
        console.error(`Error setting localStorage key "${key}":`, error);
      }
    },
    [key, storedValue]
  );

  // Remove value from localStorage
  const removeValue = useCallback(() => {
    try {
      if (typeof window !== 'undefined') {
        window.localStorage.removeItem(key);
        setStoredValue(initialValue);
      }
    } catch (error) {
      console.error(`Error removing localStorage key "${key}":`, error);
    }
  }, [key, initialValue]);

  // Listen for changes to localStorage from other tabs/windows
  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === key && e.newValue) {
        try {
          setStoredValue(JSON.parse(e.newValue) as T);
        } catch (error) {
          console.error(`Error parsing storage event for key "${key}":`, error);
        }
      }
    };

    // Listen for storage events
    window.addEventListener('storage', handleStorageChange);

    // Cleanup
    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, [key]);

  return [storedValue, setValue, removeValue];
}

/**
 * USAGE EXAMPLES:
 * 
 * // Basic usage
 * const [name, setName] = useLocalStorage('user-name', 'Guest');
 * 
 * // With TypeScript
 * const [theme, setTheme] = useLocalStorage<'light' | 'dark'>('theme', 'dark');
 * 
 * // With objects
 * const [settings, setSettings, removeSettings] = useLocalStorage('settings', {
 *   notifications: true,
 *   sound: false
 * });
 * 
 * // Update value
 * setName('John Doe');
 * 
 * // Update using function (like useState)
 * setSettings(prev => ({ ...prev, sound: true }));
 * 
 * // Remove value
 * removeSettings();
 * 
 * // Complex object example
 * interface UserPreferences {
 *   theme: 'light' | 'dark';
 *   language: string;
 *   notifications: boolean;
 * }
 * 
 * const [prefs, setPrefs] = useLocalStorage<UserPreferences>('user-prefs', {
 *   theme: 'dark',
 *   language: 'en',
 *   notifications: true
 * });
 */