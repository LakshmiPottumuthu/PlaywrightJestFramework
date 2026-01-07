import { FEED_FIELDS, FEED_FIELDS_MAPPINGS } from '@/app/feeds/configure/_constants';

export const parseJobFeed = (xml: string) => {
    const xmlString = typeof xml === 'string' ? xml : String(xml);

    const jobRegex = /<job[^>]*>([\s\S]*?)<\/job>/gi;
    const jobs: Record<string, string>[] = [];
    let jobMatch;

    while ((jobMatch = jobRegex.exec(xmlString)) !== null) {
        const jobContent = jobMatch[1];
        const obj: Record<string, string> = {};
        const tagRegex = /<([a-z_][\w-]*)[^>]*>([\s\S]*?)<\/\1>/gi;
        let tagMatch;

        while ((tagMatch = tagRegex.exec(jobContent)) !== null) {
            const key = tagMatch[1];
            let value = tagMatch[2];
            value = value.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/gi, '$1');
            value = value.replace(/<[^>]+>/g, '');
            value = value.trim();
            obj[key] = value;
        }

        if (Object.keys(obj).length > 0) {
            jobs.push(obj);
        }
    }

    const keys: string[] = jobs && jobs.length > 0 ? Array.from(new Set(jobs.flatMap((job) => Object.keys(job)))) : [];

    return { jobs, keys };
};

export const getFeedData = async (id: string) => {
    try {
        const baseUrl =
            // eslint-disable-next-line turbo/no-undeclared-env-vars
            process.env.NODE_ENV === 'development' ? 'http://localhost:3000' : process.env.NEXT_PUBLIC_API_BASE_URL;

        // TODO: Remove /public/mocks when API is ready
        // TODO: clean /mocks routes from middleware too
        const res = await fetch(`${baseUrl}/mocks/feeds/${id}.xml`);

        if (!res.ok) throw new Error('Failed to fetch');

        const xmlContent = await res.text();
        const data = parseJobFeed(xmlContent);

        return { ...data, error: null };
    } catch (error) {
        console.error(`Error loading XML file for id ${id}:`, error);

        return { jobs: [], keys: [], error: 'Failed to load feed' };
    }
};

export const getMatchedFields = (keys: string[]) => {
    const matches: Record<string, string> = {};

    for (const field of FEED_FIELDS) {
        const name = field.name;
        const matchings = FEED_FIELDS_MAPPINGS[name as keyof typeof FEED_FIELDS_MAPPINGS];
        if (matchings && matchings.length > 0) {
            const matchedKey = keys.find((key) => matchings.includes(key));
            if (matchedKey) {
                matches[name] = matchedKey;
            }
        }
    }

    return matches;
};
