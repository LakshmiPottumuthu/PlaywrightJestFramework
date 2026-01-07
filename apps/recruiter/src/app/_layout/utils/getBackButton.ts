import { BACK_BUTTON_PATHNAMES } from '../constants';

export function getBackButton(pathName: string): string | undefined {
    return Object.keys(BACK_BUTTON_PATHNAMES).find((route) => pathName.includes(route));
}
