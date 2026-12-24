import { Toast } from '@heroui/react';

import { CallColumn } from './components/columns/CallColumn';
import { EventLogColumn } from './components/columns/EventLogColumn';
import { ConnectionColumn } from './components/columns/ConnectionColumn';
import { OptionsColumn } from './components/columns/OptionsColumn';
import { Header } from './components/layout/Header';
import { DemoStoreProvider } from './state/context';

export function App() {
    return (
        <DemoStoreProvider>
            <div
                data-name='App'
                className='mx-auto flex min-h-screen max-w-360 flex-col gap-6 pb-6 lg:h-screen'
            >
                <Toast.Provider />
                <Header />
                <main
                    data-name='App.Main'
                    className='grid min-h-0 flex-1 grid-cols-1 gap-6 px-6 lg:grid-cols-5 lg:grid-rows-[minmax(0,1fr)]'
                >
                    <div
                        data-name='App.SetupStack'
                        className='flex min-h-0 flex-col gap-6 lg:col-span-2'
                    >
                        <div className='shrink-0'>
                            <ConnectionColumn />
                        </div>
                        <div className='min-h-0 flex-1'>
                            <OptionsColumn />
                        </div>
                    </div>
                    <div
                        data-name='App.CallStack'
                        className='flex min-h-0 flex-col gap-6 lg:col-span-3'
                    >
                        <div className='shrink-0'>
                            <CallColumn />
                        </div>
                        <div className='min-h-96 flex-1 lg:min-h-0'>
                            <EventLogColumn />
                        </div>
                    </div>
                </main>
            </div>
        </DemoStoreProvider>
    );
}
