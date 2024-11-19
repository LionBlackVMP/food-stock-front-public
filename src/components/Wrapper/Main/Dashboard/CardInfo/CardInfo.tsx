import React from 'react';

export type CardInfoProps = {
    title: string;
    description: string;
};

export const CardInfo: React.FC<CardInfoProps> = ({title, description}) => (
    <div>
        <h3>{title}</h3>
        <p>{description}</p>
    </div>
);
