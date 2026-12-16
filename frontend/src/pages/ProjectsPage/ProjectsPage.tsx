import { ProjectsUI } from '@components/ui/ProjectsPage';

import React, { useEffect } from 'react';
import { reachGoal } from 'utils/metrika';

export const ProjectsPage: React.FC = () => {
    useEffect(() => {
        reachGoal('VIEW_PROJECTS');
    }, []);

    return <ProjectsUI />;
};
