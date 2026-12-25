/**
 * Passive tap on every WebSocket the page opens, so raw SIP messages (incl. SDP bodies) can be shown in the
 * event log. The SDKs only print SIP traces to the browser console and expose no hook for them, so this is
 * the SDK-agnostic way to get at the full message. Install once, before the SDK opens its socket.
 */
const listeners = new Set();
let installed = false;
const KEEPALIVE = /^(ping|pong)$/i;

function emit(direction, data) {
    if (!listeners.size || typeof data !== 'string') return;
    const raw = data.trim();
    if (!raw) return; // CRLF keep-alives
    if (KEEPALIVE.test(raw)) return; // text PING/PONG keep-alives
    listeners.forEach((listener) => listener({ direction, raw }));
}

export function installSipTap() {
    if (installed || typeof window === 'undefined' || !window.WebSocket) return;
    installed = true;
    const Native = window.WebSocket;

    function TappedWebSocket(...args) {
        const ws = new Native(...args);
        ws.addEventListener('message', (event) => emit('in', event.data));
        const nativeSend = ws.send.bind(ws);
        ws.send = (data) => {
            emit('out', data);
            return nativeSend(data);
        };
        return ws;
    }
    TappedWebSocket.prototype = Native.prototype;
    Object.setPrototypeOf(TappedWebSocket, Native);
    window.WebSocket = TappedWebSocket;
}

export function subscribeSip(listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
}
