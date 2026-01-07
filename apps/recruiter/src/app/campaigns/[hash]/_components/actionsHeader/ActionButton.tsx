'use client';

import React from 'react';

import { Button, ButtonColor, ButtonVariant, Icon, IconFill } from '@cv-library/ui';

interface ActionButtonProps {
    onClick: () => void;
    icon: string;
    buttonColor?: ButtonColor;
    variant?: ButtonVariant;
    iconFill?: IconFill;
}

export const ActionButton: React.FC<ActionButtonProps> = ({
    onClick,
    icon,
    buttonColor = 'primary',
    variant = 'outline',
    iconFill = 0,
}) => (
    <Button variant={variant} className="px-4" onClick={onClick} color={buttonColor}>
        <Icon name={icon} size="lg" fill={iconFill} />
    </Button>
);

ActionButton.displayName = 'ActionButton';
