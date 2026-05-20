import { useState, useCallback, useRef } from 'react';

export function useToast() {
  const [toast, setToast] = useState({ visible: false, message: '', icon: '✅' });
  const timerRef = useRef(null);

  const showToast = useCallback((message, icon = '✅') => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setToast({ visible: true, message, icon });
    timerRef.current = setTimeout(() => {
      setToast(t => ({ ...t, visible: false }));
    }, 3200);
  }, []);

  return { toast, showToast };
}
