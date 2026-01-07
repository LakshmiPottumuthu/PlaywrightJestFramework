export interface FeedSetupStepProps {
    label: string;
    path: string;
}

export interface FeedFieldProps {
    name: string;
    label: string;
    description?: string | undefined | null;
    icon?: string;
    required?: boolean;
    child?: boolean;
}

export interface ConfigureFeedClientProps {
    id: string;
    feedFields: string[];
    feedJson: object[];
    matches: { [key: string]: string };
}

export interface FieldNameProps {
    isChild?: boolean;
    label: string;
    description?: string | null | undefined;
}

export interface FieldPreviewProps {
    isChild?: boolean;
    isNextFieldChild?: boolean;
    error?: boolean;
    errorMsg?: string;
    isMobile?: boolean;
    previewValue?: string;
}

export interface FieldStatusProps {
    isChild?: boolean;
    matched?: boolean;
    previewValue?: string;
}

export type FeedFieldMatches = { [key: string]: string };

export type JobSample = { [xmlField: string]: string };

export interface PreviewItem {
    label: string;
    value: string;
    icon: string;
}
