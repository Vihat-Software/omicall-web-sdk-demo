import { Tabs } from '@heroui/react';

import { useDemoState, useField } from '../../state/hooks';
import { V2InitOptions } from '../options/V2InitOptions';
import { V2RegisterOptions } from '../options/V2RegisterOptions';
import { V3InitOptions } from '../options/V3InitOptions';
import { V3RegisterOptions } from '../options/V3RegisterOptions';
import { SectionCard } from '../ui/SectionCard';

export function OptionsColumn() {
    const { sdkSource, sdkStatus, registerStatus } = useDemoState();
    const [tab, setTab] = useField('optionsTab');

    const initLocked = sdkStatus === 'ready' || sdkStatus === 'initializing';
    const registerLocked = registerStatus === 'registered' || registerStatus === 'registering';

    return (
        <SectionCard
            name='OptionsColumn'
            title='SDK Options'
            description='Full init() & register() option surface'
            contentClassName='overflow-hidden p-0'
        >
            <Tabs
                selectedKey={tab}
                onSelectionChange={(key) => setTab(String(key))}
                className='flex h-full min-h-0 w-full flex-col pt-4'
            >
                <Tabs.ListContainer className='mx-4'>
                    <Tabs.List aria-label='Option group'>
                        <Tabs.Tab id='init'>
                            init()
                            <Tabs.Indicator />
                        </Tabs.Tab>
                        <Tabs.Tab id='register'>
                            register()
                            <Tabs.Indicator />
                        </Tabs.Tab>
                    </Tabs.List>
                </Tabs.ListContainer>

                <Tabs.Panel
                    id='init'
                    data-name='OptionsColumn.InitPanel'
                    className='thin-scroll min-h-0 flex-1 overflow-y-auto p-4'
                >
                    {initLocked && (
                        <p
                            data-name='OptionsColumn.InitLockedNotice'
                            className='mb-3 rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-700'
                        >
                            SDK already initialized — Unregister &amp; reload the page (or switch SDK source) to change
                            init options.
                        </p>
                    )}
                    {sdkSource === 'v2' ? (
                        <V2InitOptions disabled={initLocked} />
                    ) : (
                        <V3InitOptions disabled={initLocked} />
                    )}
                </Tabs.Panel>

                <Tabs.Panel
                    id='register'
                    data-name='OptionsColumn.RegisterPanel'
                    className='thin-scroll min-h-0 flex-1 overflow-y-auto p-4'
                >
                    {registerLocked && (
                        <p
                            data-name='OptionsColumn.RegisterLockedNotice'
                            className='mb-3 rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-700'
                        >
                            Unregister to change register options.
                        </p>
                    )}
                    {sdkSource === 'v2' ? <V2RegisterOptions /> : <V3RegisterOptions disabled={registerLocked} />}
                </Tabs.Panel>
            </Tabs>
        </SectionCard>
    );
}
