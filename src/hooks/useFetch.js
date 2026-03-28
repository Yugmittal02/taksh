import { useState, useEffect, useCallback } from 'react';

export function useFetch(fetchFn, dependencies = []) {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const executeFetch = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const result = await fetchFn();
            setData(result);
        } catch (err) {
            setError(err.message || 'Error loading data');
        } finally {
            setLoading(false);
        }
    }, [...dependencies]);

    useEffect(() => {
        executeFetch();
    }, [executeFetch]);

    return { data, loading, error, refetch: executeFetch, setData };
}
