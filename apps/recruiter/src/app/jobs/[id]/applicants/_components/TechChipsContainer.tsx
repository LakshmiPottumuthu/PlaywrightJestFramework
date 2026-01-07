'use client';

import React from 'react';

import { Chip } from '@cv-library/ui';

interface TechChipsContainerProps {
    technologies: string[];
}

const TechChipsContainer: React.FC<TechChipsContainerProps> = ({ technologies }) => (
    <div>
        {technologies && technologies.length > 0 && (
            <div className="flex flex-wrap justify-center gap-2">
                {technologies.map((tech, index) => (
                    <Chip key={index}>{tech}</Chip>
                ))}
            </div>
        )}
    </div>
);

TechChipsContainer.displayName = 'TechChipsContainer';

export default TechChipsContainer;
