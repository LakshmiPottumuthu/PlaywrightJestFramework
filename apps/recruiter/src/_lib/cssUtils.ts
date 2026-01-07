export const getInputVariant = ({ error, touched }: { touched: boolean; error: boolean }) => {
    if (!touched) return 'default';

    return error ? 'error' : 'success';
};
