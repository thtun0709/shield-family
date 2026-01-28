import { createContext, useContext, useState, ReactNode } from 'react';

export type UserRole = 'parent' | 'kid';

interface RoleContextType {
  role: UserRole;
  setRole: (role: UserRole) => void;
  switchRole: () => void;
  isParent: boolean;
  isKid: boolean;
}

const RoleContext = createContext<RoleContextType | undefined>(undefined);

export const RoleProvider = ({ children }: { children: ReactNode }) => {
  const [role, setRole] = useState<UserRole>('kid');

  const switchRole = () => {
    setRole(prevRole => prevRole === 'parent' ? 'kid' : 'parent');
  };

  const value = {
    role,
    setRole,
    switchRole,
    isParent: role === 'parent',
    isKid: role === 'kid',
  };

  return <RoleContext.Provider value={value}>{children}</RoleContext.Provider>;
};

export const useRole = () => {
  const context = useContext(RoleContext);
  if (context === undefined) {
    throw new Error('useRole must be used within a RoleProvider');
  }
  return context;
};
