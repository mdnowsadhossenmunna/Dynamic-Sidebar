import { useState } from 'react';

interface UseCrudOperationsProps<T> {
    createFn?: (data: T) => Promise<any>;
    updateFn?: (id: string, data: T) => Promise<any>;
    deleteFn?: (id: string) => Promise<any>;
    onSuccess?: () => void;
}

export function useCrudOperations<T>({
    createFn,
    updateFn,
    deleteFn,
    onSuccess
}: UseCrudOperationsProps<T>) {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleCreate = async (data: T) => {
        setIsLoading(true);
        setError(null);
        try {
            if (createFn) {
                await createFn(data);
                onSuccess?.();
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An error occurred');
            throw err;
        } finally {
            setIsLoading(false);
        }
    };

    const handleUpdate = async (id: string, data: T) => {
        setIsLoading(true);
        setError(null);
        try {
            if (updateFn) {
                await updateFn(id, data);
                onSuccess?.();
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An error occurred');
            throw err;
        } finally {
            setIsLoading(false);
        }
    };

    const handleDelete = async (id: string) => {
        setIsLoading(true);
        setError(null);
        try {
            if (deleteFn) {
                await deleteFn(id);
                onSuccess?.();
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An error occurred');
            throw err;
        } finally {
            setIsLoading(false);
        }
    };

    return {
        isLoading,
        error,
        handleCreate,
        handleUpdate,
        handleDelete
    };
}
