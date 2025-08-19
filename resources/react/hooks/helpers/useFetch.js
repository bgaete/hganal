import React, { useCallback, useEffect, useState } from 'react';
import {LOCAL_STORAGE_ENCRYPT} from "../../config";

const useFetch = () => {
    const apiToken = localStorage.getItem(LOCAL_STORAGE_ENCRYPT.AUTH_TOKEN);

    const [options, setOptions] = useState(null);
    const [actions, setActions] = useState(null);

    const [response, setResponse] = useState(null);
    const [loading, setLoading] = useState(true);
    const [exception, setException] = useState(null);

    useEffect(() => {
        if (!loading) return null;
        fetchData();
    }, [loading, options]);

    const fetchData = async () => {
        try {
            const headers = {
                ...options.headers,
                Authorization: 'Bearer ' + apiToken,
            };

            const res = await fetch(options.url, {
                method: options.method,
                headers: new Headers(headers),
                body: options.body ? options.body : null,
            });

            const json = await res.json();
            setResponse(json);
            handleResponse(json);
        } catch (error) {
            setException(error);
        }

        setLoading(false);
    };

    const handleResponse = (res) => {
        if (!res) return null;

        let { status } = res;

        if (status === 'success') {
            'onSuccess' in actions ? actions.onSuccess(res) : null;
        }

        if (status === 'error') {
            'onError' in actions ? actions.onError(res) : null;
        }

        if (status === 'warning') {
            'onWarning' in actions ? actions.onWarning(res) : null;
        }

        if (status === 'validate' || status === 'fields_validation') {
            'onFieldsValidation' in actions
                ? actions.onFieldsValidation(res)
                : null;
        }
    };

    const doFetch = useCallback((options, actions = {}) => {
        setActions(actions);
        setOptions(options);
        setLoading(true);
        setException(null);
    }, []);

    return { doFetch, response, loading, exception };
};

export default useFetch;
