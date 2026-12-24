const TONE_DOT = {
    info: 'bg-sky-400',
    success: 'bg-emerald-400',
    warning: 'bg-amber-400',
    error: 'bg-rose-400',
    sip: 'bg-violet-400',
};

function formatTime(date) {
    return new Date(date).toLocaleTimeString([], { hour12: false });
}

export function EventLogPanel({ logs }) {
    return (
        <div
            data-name='EventLogPanel'
            className='thin-scroll flex min-h-0 flex-1 flex-col gap-1.5 overflow-y-auto rounded-lg bg-slate-900/95 p-3 font-mono text-xs text-slate-200'
        >
            {logs.length === 0 && (
                <p
                    data-name='EventLogPanel.Empty'
                    className='text-slate-500'
                >
                    No events yet — init the SDK to get started.
                </p>
            )}
            {logs.map((entry) => (
                <div
                    key={entry.id}
                    data-name='EventLogPanel.Entry'
                    className='flex items-start gap-2'
                >
                    <span
                        className={`mt-1 h-1.5 w-1.5 shrink-0 rounded-full ${TONE_DOT[entry.level] || TONE_DOT.info}`}
                    />
                    <span className='shrink-0 text-slate-500'>{formatTime(entry.time)}</span>
                    {entry.detail ? (
                        <details className='min-w-0 flex-1'>
                            <summary className='cursor-pointer break-all text-violet-300'>{entry.message}</summary>
                            <pre className='thin-scroll mt-1 rounded bg-black/40 p-2 break-all whitespace-pre-wrap text-slate-300'>
                                {entry.detail}
                            </pre>
                        </details>
                    ) : (
                        <span className='break-all'>{entry.message}</span>
                    )}
                </div>
            ))}
        </div>
    );
}
