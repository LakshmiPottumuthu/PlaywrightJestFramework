const convertDateToInputFormat = (date: Date): string => date.toISOString().split('T')[0];

export const formatDateForInput = (date?: string): string => {
    if (!date) return '';

    return convertDateToInputFormat(new Date(date));
};

export const formatTodayForInput = (): string => convertDateToInputFormat(new Date());
