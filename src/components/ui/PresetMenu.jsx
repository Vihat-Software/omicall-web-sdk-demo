import { Dropdown } from '@heroui/react';
import { ChevronDown } from 'lucide-react';
import { Header } from 'react-aria-components';

/** Small arrow-only dropdown for filling a field from grouped presets: groups = [{ group, items: [{ id, label }] }]. */
export function PresetMenu({ groups, onSelect, disabled, label = 'Presets' }) {
    return (
        <Dropdown>
            <Dropdown.Trigger
                data-name='PresetMenu'
                aria-label={label}
                isIconOnly
                size='sm'
                variant='ghost'
                isDisabled={disabled}
                className='size-6 min-w-6 text-slate-400'
            >
                <ChevronDown size={14} />
            </Dropdown.Trigger>
            <Dropdown.Popover placement='bottom end'>
                <Dropdown.Menu onAction={(key) => onSelect?.(String(key))}>
                    {groups.map(({ group, items }) => (
                        <Dropdown.Section key={group}>
                            <Header className='px-2 py-1 text-xs font-semibold text-slate-400'>{group}</Header>
                            {items.map((item) => (
                                <Dropdown.Item
                                    key={item.id}
                                    id={item.id}
                                    textValue={item.label}
                                >
                                    {item.label}
                                </Dropdown.Item>
                            ))}
                        </Dropdown.Section>
                    ))}
                </Dropdown.Menu>
            </Dropdown.Popover>
        </Dropdown>
    );
}
