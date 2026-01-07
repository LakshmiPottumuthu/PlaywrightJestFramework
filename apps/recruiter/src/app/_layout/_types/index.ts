import { IconProps } from '@cv-library/ui';

export type MenuItemT = {
    label: string;
    icon: IconProps;
    route?: string;
    id?: IdMenuT;
    title?: string;
    isMobile?: boolean;
    isBlankTargetOnLink?: boolean;
    subMenu?: MenuItemT[];
};

export type IdMenuT =
    | 'jobs'
    | 'create_new_job'
    | 'account_settings'
    | 'support'
    | 'sign_out'
    | 'email_support'
    | 'phone_support';

export interface ExitDialogSettingsPropsT {
    title?: string;
    content: string | string[];
    cancelLabel: string;
    cancelFlex?: boolean;
    confirmLabel: string;
    confirmIcon: string;
    confirmFlex?: boolean;
}
