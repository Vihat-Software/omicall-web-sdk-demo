import { useState } from 'react';

import { Circle, Phone, PhoneIncoming, Video } from 'lucide-react';

import { canVideoCall } from '../../lib/callUtils';
import { useSdkActions } from '../../lib/useSdkActions';
import { useDemoDispatch, useDemoState } from '../../state/hooks';
import { ActionButton } from '../ui/ActionButton';
import { SectionCard } from '../ui/SectionCard';
import { StatusChip } from '../ui/StatusChip';
import { SwitchField } from '../ui/SwitchField';
import { TextInputField } from '../ui/TextInputField';

export function CallColumn() {
    const state = useDemoState();
    const dispatch = useDemoDispatch();
    const actions = useSdkActions();
    const { sdkSource, phoneNumber, registerStatus, busy } = state;

    const [hotline, setHotline] = useState('');
    const [pbxDev, setPbxDev] = useState(false);

    const isRegistered = registerStatus === 'registered';
    const isV2 = sdkSource === 'v2';
    const canCall = isRegistered && !!phoneNumber.trim();
    const canClick2Call = canCall && !!hotline.trim();
    const canVideo = canCall && canVideoCall(phoneNumber);

    return (
        <SectionCard
            name='CallColumn'
            title='Click-to-Call'
            description={isRegistered ? 'Registered — ready to place a call' : 'Register first to unlock calling'}
            actions={
                <StatusChip
                    label={busy ? 'Busy / DND' : 'Available'}
                    tone={busy ? 'warning' : 'success'}
                    icon={
                        <Circle
                            size={10}
                            className={busy ? 'fill-amber-500 text-amber-500' : 'fill-emerald-500 text-emerald-500'}
                        />
                    }
                />
            }
        >
            <div
                data-name='CallColumn.Form'
                className='flex items-end gap-2'
            >
                <div className='min-w-0 flex-1'>
                    <TextInputField
                        name='phoneNumber'
                        label='Phone number'
                        value={phoneNumber}
                        onChange={(value) => dispatch({ type: 'SET_FIELD', path: 'phoneNumber', value })}
                        placeholder='e.g. 0000000000'
                        disabled={!isRegistered}
                        onEnter={() => canCall && actions.makeCall()}
                    />
                </div>
                <ActionButton
                    data-name='CallColumn.AudioCall'
                    tone='info'
                    onClick={() => actions.makeCall()}
                    isDisabled={!canCall}
                    className='items-center gap-1.5'
                >
                    <Phone size={16} />
                    Audio call
                </ActionButton>
                {!isV2 && (
                    <ActionButton
                        data-name='CallColumn.VideoCall'
                        tone='success'
                        onClick={() => actions.makeCall({ isVideo: true })}
                        isDisabled={!canVideo}
                        className='items-center gap-1.5'
                    >
                        <Video size={16} />
                        Video call
                    </ActionButton>
                )}
                {isV2 && (
                    <ActionButton
                        data-name='CallColumn.ToggleBusy'
                        tone={busy ? 'success' : 'warning'}
                        onClick={actions.toggleBusy}
                        isDisabled={!isRegistered}
                    >
                        {busy ? 'Set available' : 'Set busy'}
                    </ActionButton>
                )}
            </div>
            <div
                data-name='CallColumn.Click2Call'
                className='mt-3 flex items-end gap-2'
            >
                <div className='min-w-0 flex-1'>
                    <TextInputField
                        name='hotline'
                        label='Hotline'
                        value={hotline}
                        onChange={setHotline}
                        placeholder='Hotline number for Click2Call'
                        disabled={!isRegistered}
                    />
                </div>
                <ActionButton
                    data-name='CallColumn.Click2CallButton'
                    tone='brand'
                    onClick={() => actions.click2Call({ hotline: hotline.trim(), usingServerDev: pbxDev })}
                    isDisabled={!canClick2Call}
                    className='items-center gap-1.5'
                >
                    <PhoneIncoming size={16} />
                    Click2Call
                </ActionButton>
            </div>
            <div data-name='CallColumn.Click2CallOptions'>
                <SwitchField
                    label='Pbx DEV'
                    description={
                        isV2
                            ? 'Not supported by SDK v2 (makeRemoteCall has no using_server_dev)'
                            : 'Sends using_server_dev to remoteCall'
                    }
                    isSelected={pbxDev && !isV2}
                    onChange={setPbxDev}
                    isDisabled={isV2}
                />
            </div>
        </SectionCard>
    );
}
