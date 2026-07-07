import { PerformancesUI } from '@components/ui/PerformancesPage';
import React, { useEffect } from 'react';
import { reachGoal } from 'utils/metrika';

export const PerformancesPage: React.FC = () => {
    useEffect(() => {
        reachGoal('VIEW_PERFORMANCES');
    }, []);

    return (
        <>
            <PerformancesUI />
        </>
    );
};
