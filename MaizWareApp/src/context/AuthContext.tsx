import React, { createContext, PropsWithChildren, useContext, useMemo, useState } from 'react';

import { UserDto } from '@/services/usersService';

type AuthContextValue = {
  currentUser: UserDto | null;
  currentUserId: number | null;
  setCurrentUser: (user: UserDto | null) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: PropsWithChildren) {
  const [currentUser, setCurrentUser] = useState<UserDto | null>(null);

  const value = useMemo(
    () => ({
      currentUser,
      currentUserId: currentUser?.userId ?? null,
      setCurrentUser,
      logout: () => setCurrentUser(null),
    }),
    [currentUser],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider');
  }

  return context;
}

