import sanitizeHtml from 'sanitize-html';

export const allowedTagNames = ['p', 'b', 'strong', 'i', 'em', 'ul', 'ol', 'li'];

export const sanitizeOptions: sanitizeHtml.IOptions = {
    allowedTags: allowedTagNames,
    allowedAttributes: {}, // No attributes allowed on any tags
    allowedClasses: {}, // No classes allowed
    allowedSchemes: [], // No URL schemes allowed
    allowedSchemesByTag: {},
    allowedSchemesAppliedToAttributes: [],
    allowProtocolRelative: false,
    enforceHtmlBoundary: false,
};

export function sanitizeInput(dirty: string, options?: sanitizeHtml.IOptions): string {
    const mergedOptions = { ...sanitizeOptions, ...options };

    return sanitizeHtml(dirty, mergedOptions);
}
