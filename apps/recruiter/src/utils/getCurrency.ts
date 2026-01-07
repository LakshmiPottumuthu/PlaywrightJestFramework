import { CurrencyType } from '@cv-library/ui';

export const getCurrency = (currency: CurrencyType) => {
    const symbol = currency === 'USD' ? '$' : '£';

    return { currency, symbol };
};
