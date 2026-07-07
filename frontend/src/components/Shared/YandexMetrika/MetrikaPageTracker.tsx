import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { hit } from 'utils/metrika';

export const MetrikaPageTracker = () => {
    const location = useLocation();

    useEffect(() => {
        const url = location.pathname + location.search;

        hit(url);
    }, [location]);

    return null;
};