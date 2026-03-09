import { useState, useCallback } from 'react';

type MessageType = 'success' | 'error' | 'info';

interface Message {
    type: MessageType;
    text: string;
}

export function useFormMessage() {
    const [message, setMessage] = useState<Message | null>(null);

    const showMessage = useCallback((type: MessageType, text: string) => {
        setMessage({ type, text });
        setTimeout(() => setMessage(null), 5000);
    }, []);

    const clearMessage = useCallback(() => {
        setMessage(null);
    }, []);

    return {
        message,
        showMessage,
        clearMessage
    };
}
