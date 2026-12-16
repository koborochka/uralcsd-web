export const THEATER_TIME_ZONE = 'Asia/Yekaterinburg';

export type DateInput = string | Date;

export interface TheaterDateParts {
    year: number;
    month: number;
    day: number;
    hour: number;
    minute: number;
    second: number;
}

const pad2 = (value: number) => String(value).padStart(2, '0');

const parseDate = (value: DateInput): Date => {
    const date = value instanceof Date ? new Date(value.getTime()) : new Date(value);

    if (Number.isNaN(date.getTime())) {
        throw new RangeError(`Invalid date value: ${String(value)}`);
    }

    return date;
};

const dateTimeFormatter = new Intl.DateTimeFormat('en-US', {
    timeZone: THEATER_TIME_ZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23',
});

const dayMonthFormatter = new Intl.DateTimeFormat('ru-RU', {
    timeZone: THEATER_TIME_ZONE,
    day: 'numeric',
    month: 'long',
});

const weekdayFormatter = new Intl.DateTimeFormat('ru-RU', {
    timeZone: THEATER_TIME_ZONE,
    weekday: 'long',
});

const getPartValue = (parts: Intl.DateTimeFormatPart[], type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value;

export const getTheaterDateParts = (value: DateInput): TheaterDateParts => {
    const parts = dateTimeFormatter.formatToParts(parseDate(value));

    return {
        year: Number(getPartValue(parts, 'year')),
        month: Number(getPartValue(parts, 'month')),
        day: Number(getPartValue(parts, 'day')),
        hour: Number(getPartValue(parts, 'hour')),
        minute: Number(getPartValue(parts, 'minute')),
        second: Number(getPartValue(parts, 'second')),
    };
};

export const getTheaterDateKey = (value: DateInput): string => {
    const { year, month, day } = getTheaterDateParts(value);
    return `${year}-${pad2(month)}-${pad2(day)}`;
};

export const getTheaterMonthIndex = (value: DateInput): number => getTheaterDateParts(value).month - 1;

export const getCurrentTheaterMonthIndex = (now: Date = new Date()): number => getTheaterMonthIndex(now);

export const getTimestamp = (value: DateInput): number => parseDate(value).getTime();

const getDayAndMonth = (value: DateInput): { day: string; month: string } => {
    const parts = dayMonthFormatter.formatToParts(parseDate(value));

    return {
        day: getPartValue(parts, 'day') ?? '',
        month: getPartValue(parts, 'month') ?? '',
    };
};

export const formatToWeekday = (value: DateInput): string => weekdayFormatter.format(parseDate(value));

export const formatToFullDateTime = (value: DateInput): string => {
    const { day, month } = getDayAndMonth(value);
    const { hour, minute } = getTheaterDateParts(value);

    return `${day} ${month} ${pad2(hour)}:${pad2(minute)}`;
};

export const formatToMonth = (value: DateInput): string => getDayAndMonth(value).month;

export const formatToDate = (value: DateInput): string => {
    const { day, month } = getDayAndMonth(value);
    return `${day} ${month}`;
};

export const formatToTime = (value: DateInput): string => {
    const { hour, minute } = getTheaterDateParts(value);
    return `${pad2(hour)}:${pad2(minute)}`;
};
