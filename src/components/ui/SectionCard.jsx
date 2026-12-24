import { Card } from '@heroui/react';

export function SectionCard({
    title,
    description,
    actions,
    children,
    name = 'SectionCard',
    className = '',
    contentClassName = 'overflow-y-auto',
}) {
    return (
        <Card
            data-name={name}
            className={`flex h-full min-h-0 flex-col p-0 gap-0 ${className}`}
        >
            <Card.Header className='flex-row items-center justify-between gap-2 px-4 pt-4'>
                <div>
                    <Card.Title>{title}</Card.Title>
                    {description && <Card.Description>{description}</Card.Description>}
                </div>
                {actions}
            </Card.Header>
            <Card.Content className={`min-h-0 flex-1 p-4 ${contentClassName}`}>{children}</Card.Content>
        </Card>
    );
}
