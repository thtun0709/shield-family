import { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { useRole } from './RoleContext';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'parent' | 'kid';
  avatar?: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string, role: 'parent' | 'kid') => Promise<void>;
  logout: () => void;
  requestRoleSwitch: (toRole: 'parent' | 'kid', pin?: string) => Promise<boolean>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const { setRole } = useRole();

  useEffect(() => {
    // Check localStorage for saved session
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      const parsedUser = JSON.parse(savedUser);
      setUser(parsedUser);
      setRole(parsedUser.role);
    }
  }, [setRole]);

  const login = async (email: string, password: string, role: 'parent' | 'kid') => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Mock user data
    const mockUser: User = {
      id: '1',
      name: role === 'parent' ? 'Phụ huynh' : 'Thanh Tùng',
      email,
      role,
    };

    setUser(mockUser);
    setRole(role);
    localStorage.setItem('user', JSON.stringify(mockUser));
  };

  const logout = () => {
    setUser(null);
    setRole('kid');
    localStorage.removeItem('user');
  };

  const requestRoleSwitch = async (toRole: 'parent' | 'kid', pin?: string): Promise<boolean> => {
    // If switching to parent mode, require PIN
    if (toRole === 'parent') {
      // Mock PIN validation (should be 1234)
      if (pin !== '1234') {
        return false;
      }
    }

    if (user) {
      const updatedUser = { ...user, role: toRole };
      setUser(updatedUser);
      setRole(toRole);
      localStorage.setItem('user', JSON.stringify(updatedUser));
    }
    
    return true;
  };

  const value = {
    user,
    isAuthenticated: !!user,
    login,
    logout,
    requestRoleSwitch,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
