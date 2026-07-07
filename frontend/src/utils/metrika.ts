import { METRIKA_ID } from "consts";

export const reachGoal = (goal: string, params?: object) => {
    window.ym?.(METRIKA_ID, 'reachGoal', goal, params);
};

export const hit = (url: string) => {
    window.ym?.(METRIKA_ID, 'hit', url);
};