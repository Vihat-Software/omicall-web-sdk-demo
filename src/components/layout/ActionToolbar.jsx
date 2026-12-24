import { CircleCheck } from 'lucide-react';

import { useSdkActions } from '../../lib/useSdkActions';
import { useDemoState } from '../../state/hooks';
import { ActionButton } from '../ui/ActionButton';
import { StatusChip } from '../ui/StatusChip';

/** Init / Register / Unregister. Each step collapses into a status chip once it has succeeded. */
export function ActionToolbar() {
    const state = useDemoState();
    const actions = useSdkActions();
    const { sdkVersion, sipRealm, sipUser, sipPassword, sdkStatus, registerStatus } = state;

    const hasSipIdentity = Boolean(sdkVersion.trim() && sipRealm.trim() && sipUser.trim() && sipPassword.trim());
    const isReady = sdkStatus === 'ready';
    const isRegistered = registerStatus === 'registered';
    const canInit = hasSipIdentity && sdkStatus !== 'initializing';
    const canRegister = isReady && registerStatus !== 'registering';

    return (
        <div
            data-name='ActionToolbar'
            className='flex flex-wrap items-center gap-2'
        >
            {isReady ? (
                <StatusChip
                    label='SDK ready'
                    tone='success'
                    icon={<CircleCheck size={14} />}
                />
            ) : (
                <ActionButton
                    data-name='ActionToolbar.Init'
                    tone='brand'
                    onClick={actions.init}
                    isDisabled={!canInit}
                    isPending={sdkStatus === 'initializing'}
                    title={
                        hasSipIdentity ? undefined : 'Fill in SDK version, SIP realm, user & password to unlock Init'
                    }
                >
                    {sdkStatus === 'initializing'
                        ? 'Initializing…'
                        : sdkStatus === 'error'
                          ? '① Retry init'
                          : '① Init SDK'}
                </ActionButton>
            )}
            {isRegistered ? (
                <>
                    <StatusChip
                        label='Registered'
                        tone='success'
                        icon={<CircleCheck size={14} />}
                    />
                    <ActionButton
                        data-name='ActionToolbar.Unregister'
                        tone='danger'
                        onClick={actions.unregister}
                    >
                        Unregister
                    </ActionButton>
                </>
            ) : (
                <ActionButton
                    data-name='ActionToolbar.Register'
                    tone='success'
                    onClick={actions.register}
                    isDisabled={!canRegister}
                    isPending={registerStatus === 'registering'}
                >
                    {registerStatus === 'registering' ? 'Registering…' : '② Register'}
                </ActionButton>
            )}
        </div>
    );
}
