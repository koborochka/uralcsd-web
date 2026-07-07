import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { AboutPageUI } from '@components/ui/AboutPage';
import { selectTheaterInfo, selectTheaterLoading, selectTheaterError } from 'services/selectors/theaterSelectors';
import { reachGoal } from 'utils/metrika';

export const AboutPage: React.FC = () => {
    const theaterInfo = useSelector(selectTheaterInfo);
    const loading = useSelector(selectTheaterLoading);
    const error = useSelector(selectTheaterError);

    useEffect(() => {
        reachGoal('VIEW_ABOUT');
    }, []);

    if (loading) {
        return <div className="loading">Загрузка информации о театре...</div>;
    }
    if (error) {
        return <div className="error">Ошибка: {error}</div>;
    }

    return <AboutPageUI theaterInfo={theaterInfo} />;
};
