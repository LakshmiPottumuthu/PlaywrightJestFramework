export type ApiError = {
    status: number;
    code?: string;
    message: string;
    details?: unknown;
    error?: unknown;
};

function isObject(v: unknown): v is Record<string, unknown> {
    return typeof v === 'object' && v !== null;
}

function getStringProp(obj: unknown, key: string): string | undefined {
    // eslint-disable-next-line no-undefined
    if (!isObject(obj)) return undefined;
    const val = obj[key];

    // eslint-disable-next-line no-undefined
    return typeof val === 'string' ? val : undefined;
}

function isJsonContentType(ct: string | null): boolean {
    return !!ct && ct.toLowerCase().includes('application/json');
}

function truncate(text: string, max = 800): string {
    return text.length > max ? `${text.slice(0, max)}…` : text;
}

async function readBodySafely(res: Response): Promise<{ body: unknown; message: string }> {
    const ct = res.headers.get('content-type');
    if (isJsonContentType(ct)) {
        try {
            const json: unknown = await res.clone().json();
            const msg = getStringProp(json, 'message') ?? '';

            return { body: json, message: msg };
        } catch {
            /* fall through to text */
        }
    }
    let text = '';
    try {
        text = await res.clone().text();
    } catch {
        /* ignore */
    }

    return { body: text, message: truncate(text || '[no body]') };
}

/**
 * Unwrap an openapi-fetch call and throw a rich ApiError on failure.
 * (Relies on `response` being present from openapi-fetch.)
 */
export async function call<T>(p: Promise<{ data?: T; error?: unknown; response: Response }>): Promise<T> {
    const { data, response, error } = await p;

    if (!response.ok) {
        // If openapi-fetch already parsed the error, use it directly.
        if (error) {
            const msg =
                getStringProp(error, 'message') ??
                getStringProp(error, 'title') ??
                `HTTP ${response.status} ${response.statusText}`;
            const code = getStringProp(error, 'code') ?? getStringProp(error, 'type');

            const err: ApiError = {
                status: response.status,
                code,
                message: msg,
                details: error, // The full parsed error object is the detail
            };
            throw err;
        }

        const { body, message } = await readBodySafely(response);
        const code = getStringProp(body, 'code') ?? getStringProp(body, 'error');
        const msg = message || `HTTP ${response.status} ${response.statusText}`;

        const err: ApiError = {
            status: response.status,
            code,
            message: msg,
            details: body,
            error,
        };
        throw err;
    }

    if (typeof data === 'undefined') {
        const err: ApiError = { status: response.status, message: 'Empty response' };
        throw err;
    }

    return data;
}

/** Like call<T> but ignores body for no-content cases. */
export async function callVoid(p: Promise<{ data?: unknown; error?: unknown; response: Response }>): Promise<void> {
    const { response } = await p;

    if (!response.ok) {
        const { body, message } = await readBodySafely(response);
        const err: ApiError = {
            status: response.status,
            message: message || `HTTP ${response.status} ${response.statusText}`,
            details: body,
        };
        throw err;
    }
}
