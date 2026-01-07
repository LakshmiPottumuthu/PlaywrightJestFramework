import type { paths as AppPaths } from '@/types/app-openapi';

export type UserByIdResponse = AppPaths['/users/{id}']['get']['responses']['200']['content']['application/json'];
