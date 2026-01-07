import React from 'react';

interface LoadingIconProps {
    size?: number;
}

// THIS IS A MOCK LOADING UNTIL WE TRY TO FIX THE ICONS ISSUE TO BE RENDERED FULLY AS ICONS INSTEAD OF IT'S NAME
// I'M SPEAKING ABOUT THE SPINNER FROM UI-SYSTEM WHICH RENDERS ICON'NAME FIRST THEN THE ICON ITSELF
const LoadingIcon: React.FC<LoadingIconProps> = ({ size = 30 }) => (
    <div>
        <div
            style={{
                width: size,
                height: size,
                border: '6px solid #e0e0e0',
                borderTop: '6px solid #3498db',
                borderRadius: '50%',
                animation: 'spin 1s linear infinite',
            }}
        />
        <style>
            {`
                @keyframes spin {
                    0% { transform: rotate(0deg);}
                    100% { transform: rotate(360deg);}
                }
            `}
        </style>
    </div>
);

LoadingIcon.displayName = 'LoadingIcon';

export default LoadingIcon;
