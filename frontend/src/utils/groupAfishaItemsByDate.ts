import { IAfishaItemsWithPerformance } from 'types/afishaItemsWithPerformance';
import { getTheaterDateKey, getTimestamp } from './theaterTime';

export const groupAfishaItemsByDate = (items: IAfishaItemsWithPerformance[]) => {
    const sortedItems = [...items].sort((a, b) => getTimestamp(a.date) - getTimestamp(b.date));

    return sortedItems.reduce(
        (acc, item) => {
            // Группируем по календарной дате в часовом поясе театра
            const dateKey = getTheaterDateKey(item.date);

            if (!acc[dateKey]) {
                acc[dateKey] = [];
            }
            acc[dateKey].push(item);
            return acc;
        },
        {} as { [key: string]: IAfishaItemsWithPerformance[] },
    );
};