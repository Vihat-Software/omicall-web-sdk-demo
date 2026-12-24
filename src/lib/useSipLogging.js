import { useEffect } from 'react';

import { logEntry, useDemoDispatch } from '../state/hooks';

import { subscribeSip } from './sipTap';

/** Pushes every SIP frame into the event log with its full text as `detail`. */
export function useSipLogging() {
    const dispatch = useDemoDispatch();

    useEffect(() => {
        return subscribeSip(({ direction, raw }) => {
            const summary = raw.split(/\r?\n/, 1)[0];
            const arrow = direction === 'out' ? '→ SIP' : '← SIP';
            dispatch({ type: 'ADD_LOG', entry: logEntry('sip', `${arrow} ${summary}`, raw) });
        });
    }, [dispatch]);
}
