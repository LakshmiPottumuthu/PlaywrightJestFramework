export const validateEmail = (value: string | undefined) => {
    if (!value) return false;
    const atIndex = value.lastIndexOf('@');
    if (atIndex === -1) return false;
    const domain = value.slice(atIndex + 1);
    // domain must have at least one dot (e.g. example.com)
    const labels = domain.split('.').filter(Boolean);
    if (labels.length < 2) return false;
    // validate TLD (last label) consists only of letters and length 2-63
    const tld = labels[labels.length - 1];
    if (!/^[a-z]{2,63}$/i.test(tld)) return false;
    // validate other labels (subdomain/domain) allow letters, numbers, hyphens
    for (let i = 0; i < labels.length - 1; i++) {
        if (!/^[a-z0-9-]{1,63}$/i.test(labels[i])) return false;
    }

    return true;
};

export const validateNoSpecialChars = (value: string | undefined) => {
    if (!value) return false;

    const pattern = /^[\p{L}\s]+$/u;

    return pattern.test(value);
};

export const validateFullName = (value: string) => {
    if (!value) return false;
    // Allow Unicode letters, dashes and spaces (e.g. "Anne-Marie", "Mary Jane")
    // eslint-disable-next-line no-useless-escape
    const pattern = /^(?!.*\.\.)[\p{L}'\-\.\s]+$/u;

    return pattern.test(value);
};
