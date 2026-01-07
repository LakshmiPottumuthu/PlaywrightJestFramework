import { components } from '@/types/organisations-openapi';

export type Organisation = components['schemas']['Organisation'];
export type OrganisationHashOrAccountHash = components['schemas']['OrganisationHashOrAccountHash'];
export type CreateOrganisationRequest = components['schemas']['CreateOrganisationRequest'];
export type OrganisationPut = components['schemas']['OrganisationPut'];

export const ORGANISATION_STATUSES = ['active', 'blocked', 'pending', 'archived'] as const;

export type OrganisationStatus = (typeof ORGANISATION_STATUSES)[number];
