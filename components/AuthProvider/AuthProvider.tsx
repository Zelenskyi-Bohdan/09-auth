'use client';

import { checkSession, getMe } from '../../lib/api/clientApi';
import { useAuthStore } from '../../lib/store/authStore';
import { useState, useEffect } from 'react';

type Props = {
  children: React.ReactNode;
};

const AuthProvider = ({ children }: Props) => {
    const setUser = useAuthStore((state) => state.setUser);
    const clearAuth = useAuthStore((state) => state.clearAuth);
    const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
        try {
            await checkSession();
            const user = await getMe();
            setUser(user);
            
        } catch {
            clearAuth();
        } finally {
            setIsLoading(false);
        };
    };
    fetchUser();
  }, [setUser, clearAuth]);

    if (isLoading) {
        return <div>Loading...</div>;
    }
    
    return children;
};

export default AuthProvider;