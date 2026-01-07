export const formatDecimalValue = (value: string | number): string => {
    const normalizedVal = String(value).replace(',', '.');
    const decimalIndex = normalizedVal.indexOf('.');

    if (decimalIndex === -1) {
        return normalizedVal;
    }

    const decimalPlaces = normalizedVal.length - decimalIndex - 1;

    if (decimalPlaces > 2) {
        return String(Math.round(Number(normalizedVal) * 100) / 100);
    }

    return String(value);
};
