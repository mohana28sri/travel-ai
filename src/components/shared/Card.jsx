import React from 'react';
import './Card.css';

const Card = ({
    children,
    variant = 'default',
    hover = false,
    padding = 'default',
    className = '',
    onClick,
    style = {},
    ...props
}) => {
    const cardClasses = [
        'card',
        `card-${variant}`,
        `card-padding-${padding}`,
        hover && 'card-hover',
        onClick && 'card-clickable',
        className
    ].filter(Boolean).join(' ');

    return (
        <div
            className={cardClasses}
            onClick={onClick}
            style={style}
            {...props}
        >
            {children}
        </div>
    );
};

export default Card;
