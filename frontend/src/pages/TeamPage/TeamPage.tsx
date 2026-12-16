import React, { useEffect } from 'react';
import { TeamPageUI } from '@components/ui/TeamPage';
import { reachGoal } from 'utils/metrika';

export const TeamPage: React.FC = () => {
    useEffect(() => {
        reachGoal('VIEW_AFISHA');
    }, []);

    return <TeamPageUI />;
};
