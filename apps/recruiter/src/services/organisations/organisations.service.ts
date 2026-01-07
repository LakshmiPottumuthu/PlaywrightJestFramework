import {
    CreateOrganisationRequest,
    Organisation,
    OrganisationHashOrAccountHash,
    OrganisationPut,
    OrganisationStatus,
} from '../_types/organisations';
import { call } from '../http';
import { getOrganisationsApi } from './organisations.client';

export async function searchOrganisations(
    params: {
        q?: string;
        status?: OrganisationStatus;
        created_from?: string;
        created_to?: string;
        owner?: string;
    },
    accessToken: string
): Promise<{ orgs: Organisation[] }> {
    const api = getOrganisationsApi();
    // eslint-disable-next-line no-undefined
    const headers = accessToken ? { Authorization: `Bearer ${accessToken}` } : undefined;

    return call(
        api.GET('/orgs', {
            params: {
                query: {
                    ...(params.q && { q: params.q }),
                    ...(params.status && { status: params.status }),
                    ...(params.created_from && { created_from: params.created_from }),
                    ...(params.created_to && { created_to: params.created_to }),
                    ...(params.owner && { owner: params.owner }),
                },
            },
            headers,
        })
    );
}

export async function getOrganisationByHash(
    hash: OrganisationHashOrAccountHash,
    accessToken: string
): Promise<Organisation> {
    const api = getOrganisationsApi();
    // eslint-disable-next-line no-undefined
    const headers = accessToken ? { Authorization: `Bearer ${accessToken}` } : undefined;

    return call(
        api.GET('/orgs/{hash}', {
            params: { path: { hash } },
            headers,
        })
    );
}

export async function createOrganisation(body: CreateOrganisationRequest, accessToken: string): Promise<Organisation> {
    const api = getOrganisationsApi();
    // eslint-disable-next-line no-undefined
    const headers = accessToken ? { Authorization: `Bearer ${accessToken}` } : undefined;

    return call(
        api.POST('/orgs', {
            body,
            headers,
        })
    );
}

export async function updateOrganisation(
    hash: OrganisationHashOrAccountHash,
    body: OrganisationPut,
    accessToken: string
): Promise<Organisation> {
    const api = getOrganisationsApi();
    // eslint-disable-next-line no-undefined
    const headers = accessToken ? { Authorization: `Bearer ${accessToken}` } : undefined;

    return call(
        api.PUT('/orgs/{hash}', {
            params: { path: { hash } },
            body,
            headers,
        })
    );
}

export async function deleteOrganisation(hash: OrganisationHashOrAccountHash): Promise<void> {
    const api = getOrganisationsApi();

    return call(
        api.DELETE('/orgs/{hash}', {
            params: { path: { hash } },
        })
    );
}

export async function blockOrganisation(hash: OrganisationHashOrAccountHash): Promise<Organisation> {
    const api = getOrganisationsApi();

    return call(
        api.POST('/orgs/{hash}/block', {
            params: { path: { hash } },
        })
    );
}

export async function verifyOrganisation(
    hash: OrganisationHashOrAccountHash,
    accessToken: string
): Promise<Organisation> {
    const api = getOrganisationsApi();
    // eslint-disable-next-line no-undefined
    const headers = accessToken ? { Authorization: `Bearer ${accessToken}` } : undefined;

    return call(
        api.POST('/orgs/{hash}/verify', {
            params: { path: { hash } },
            headers,
        })
    );
}
