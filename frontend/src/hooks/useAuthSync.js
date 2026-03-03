import { useEffect, useRef } from 'react';
import { useUser, useAuth } from '@clerk/clerk-react';
import apiClient, { setAuthToken } from '../api/client';

export function useAuthSync() {
    const { user, isSignedIn } = useUser();
    const { getToken } = useAuth();
    const hasSynced = useRef(false);

    useEffect(() => {
        if (!isSignedIn || !user || hasSynced.current) return;

        const syncUser = async () => {
            try {
                const token = await getToken();
                setAuthToken(token);

                await apiClient.post('/auth/sync', {
                    name: user.fullName || user.firstName || 'User',
                    email: user.primaryEmailAddress?.emailAddress,
                    avatarUrl: user.imageUrl,
                    role: 'CLIENT',
                });

                hasSynced.current = true;
                console.log('User synced with backend');
            } catch (err) {
                console.error('Failed to sync user:', err);
            }
        };

        syncUser();
    }, [isSignedIn, user, getToken]);
}
