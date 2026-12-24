import { useSipLogging } from '../../lib/useSipLogging';
import { useDemoDispatch, useDemoState } from '../../state/hooks';
import { EventLogPanel } from '../ui/EventLogPanel';
import { SectionCard } from '../ui/SectionCard';

export function EventLogColumn() {
    const { logs } = useDemoState();
    const dispatch = useDemoDispatch();

    useSipLogging();

    return (
        <SectionCard
            name='EventLogColumn'
            title='Event log'
            description='SDK events and SIP messages — expand a SIP row to see the full message + SDP'
            actions={
                <div className='flex gap-3 self-end'>
                    <button
                        data-name='EventLogColumn.Clear'
                        type='button'
                        onClick={() => dispatch({ type: 'CLEAR_LOGS' })}
                        disabled={logs.length === 0}
                        className='text-xs text-slate-400 hover:text-slate-600 disabled:opacity-40'
                    >
                        Clear
                    </button>
                </div>
            }
        >
            <div className='flex h-full min-h-0 flex-col'>
                <EventLogPanel logs={logs} />
            </div>
        </SectionCard>
    );
}
