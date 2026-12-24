import { version } from '../../../package.json';
import { useDemoState } from '../../state/hooks';
import { ActionToolbar } from './ActionToolbar';

export function Header() {
    const { sdkSource } = useDemoState();

    return (
        <header
            data-name='Header'
            className='flex flex-wrap items-center justify-between gap-3 px-6 pt-6'
        >
            <div data-name='Header.Title'>
                <h1 className='text-xl font-bold text-slate-800'>
                    OMICall SDK Demo <span className='text-sm font-medium text-slate-400'>v{version}</span>
                </h1>
                <p className='text-sm text-slate-500'>
                    Exercise every <code className='rounded bg-slate-200/70 px-1 py-0.5 text-xs'>init()</code> &amp;{' '}
                    <code className='rounded bg-slate-200/70 px-1 py-0.5 text-xs'>register()</code> option for SDK{' '}
                    <span className='text-brand-700 font-semibold'>{sdkSource}</span>.
                </p>
            </div>
            <ActionToolbar />
        </header>
    );
}
