import { compact, parseAdvancedJson } from '../json';
import { loadScript } from '../loadScript';

const CDN_BASE = 'https://cdn.omicrm.com/sdk/web';

function getGlobal() {
    return window.OMICallSDK;
}

async function loadSdk({ version }) {
    await loadScript(`${CDN_BASE}/${version}/core.min.js`, { 'omi-call-sdk': '' });
    if (typeof window.OMICallSDK === 'undefined') {
        throw new Error('SDK script loaded but window.OMICallSDK is not defined.');
    }
    return window.OMICallSDK;
}

async function init(options) {
    const sdk = getGlobal();
    const config = compact({
        lng: options.lng,
        ui: compact({
            toggleDial: options.toggleDial,
            dialPosition: options.dialPosition,
            minimizeNewCall: options.minimizeNewCall,
        }),
        ringtoneVolume: options.ringtoneVolume,
        phoneMasked: options.phoneMaskEnable
            ? {
                  enable: true,
                  len: options.phoneMaskLen,
                  char: options.phoneMaskChar,
                  ltr: options.phoneMaskLtr,
              }
            : undefined,
        searchRecentCall: options.searchRecentCall,
        ...parseAdvancedJson(options.advancedJson),
    });
    return sdk.init(config);
}

/** Parses the "customHeaders" JSON textarea (Record<string, string>, per SdkRegisterConfigs) or returns undefined when empty. */
function parseCustomHeaders(text) {
    const headers = parseAdvancedJson(text);
    const entries = Object.entries(headers);
    if (!entries.length) return undefined;
    const invalid = entries.find(([, value]) => typeof value !== 'string');
    if (invalid) throw new Error(`customHeaders["${invalid[0]}"] must be a string (Record<string, string>)`);
    return headers;
}

async function register({
    sipRealm,
    sipUser,
    sipPassword,
    isGuest,
    sipUid,
    expires,
    wssUri,
    audioCodecs,
    iceTransportPolicy,
    customHeaders,
    advancedJson,
}) {
    const sdk = getGlobal();
    const config = compact({
        sipRealm,
        sipUser,
        sipPassword,
        isGuest: isGuest || undefined,
        sipUid: sipUid || undefined,
        expires: expires || undefined,
        wssUri: wssUri || undefined,
        audioCodecs: audioCodecs?.length ? audioCodecs : undefined,
        iceTransportPolicy: iceTransportPolicy || undefined,
        customHeaders: parseCustomHeaders(customHeaders),
        ...parseAdvancedJson(advancedJson),
    });
    return sdk.register(config);
}

function unregister() {
    getGlobal().unregister();
}

function onEvent(name, cb) {
    getGlobal().on(name, cb);
}

function offEvent(name, cb) {
    getGlobal().off(name, cb);
}

/** `reregister`/`SB_STATE` are legacy runtime APIs (not in the published type surface) kept for DND-style busy toggling. */
function setBusy(next) {
    const sdk = getGlobal();
    const state = next ? sdk.SB_STATE?.BUSY : sdk.SB_STATE?.ONLINE;
    if (state !== undefined && typeof sdk.reregister === 'function') {
        sdk.reregister(state);
    }
    return next;
}

async function makeCall(remoteNumber, { isVideo } = {}) {
    return getGlobal().makeCall(remoteNumber, isVideo ? { isVideo: true } : undefined);
}

/** `remoteCall(phone, hotline, using_server_dev)`: SDK calls the BE, which pushes an inbound call to the current extension. */
async function remoteCall(remoteNumber, { hotline, usingServerDev } = {}) {
    const sdk = getGlobal();
    if (typeof sdk.remoteCall !== 'function') throw new Error('This SDK build has no remoteCall.');
    const result = await sdk.remoteCall(remoteNumber, hotline, !!usingServerDev);
    if (result instanceof Error) throw result;
    if (result === false) throw new Error('Click2Call request was not successful.');
    return result;
}

function getVersion() {
    return getGlobal()?.version;
}

export const v3Adapter = {
    id: 'v3',
    getGlobal,
    isLoaded: () => typeof window.OMICallSDK !== 'undefined',
    loadSdk,
    init,
    register,
    unregister,
    onEvent,
    offEvent,
    setBusy,
    makeCall,
    remoteCall,
    getVersion,
};
