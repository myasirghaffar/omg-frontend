import { createContext, useContext, useReducer, useEffect } from 'react';

const AuthContext = createContext();

// Dummy users with different roles - matching the Login page credentials
const DUMMY_USERS = [
  {
    id: 1,
    email: 'admin@example.com',
    password: 'password',
    role: 'admin',
    name: 'Admin User'
  },
  {
    id: 2,
    email: 'manager@example.com',
    password: 'password',
    role: 'manager',
    name: 'Manager User'
  },
  {
    id: 3,
    email: 'user@example.com',
    password: 'password',
    role: 'user',
    name: 'Regular User'
  },
  {
    id: 4,
    email: 'imran@senewtech.com',
    password: 'Senew@123',
    role: 'admin',
    name: 'Imran'
  }
];

const authReducer = (state, action) => {
  switch (action.type) {
    case 'LOGIN':
      return {
        ...state,
        user: action.payload,
        isAuthenticated: true,
        loading: false
      };
    case 'LOGOUT':
      return {
        ...state,
        user: null,
        isAuthenticated: false,
        loading: false
      };
    case 'SET_LOADING':
      return {
        ...state,
        loading: action.payload
      };
    default:
      return state;
  }
};

const initialState = {
  user: null,
  isAuthenticated: false,
  loading: true
};

export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  useEffect(() => {
    // Check if user is logged in on app start
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      dispatch({ type: 'LOGIN', payload: JSON.parse(savedUser) });
    } else {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  }, []);

  const login = async (email, password) => {
    dispatch({ type: 'SET_LOADING', payload: true });
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const user = DUMMY_USERS.find(
      u => u.email === email && u.password === password
    );
    
    if (user) {
      const { password: _, ...userWithoutPassword } = user;
      localStorage.setItem('user', JSON.stringify(userWithoutPassword));
      dispatch({ type: 'LOGIN', payload: userWithoutPassword });
      return { success: true };
    } else {
      dispatch({ type: 'SET_LOADING', payload: false });
      return { success: false, error: 'Invalid credentials' };
    }
  };

  const logout = () => {
    localStorage.removeItem('user');
    dispatch({ type: 'LOGOUT' });
  };

  const hasRole = (requiredRole) => {
    if (!state.user) return false;
    
    const roleHierarchy = {
      'admin': ['admin', 'manager', 'user'],
      'manager': ['manager', 'user'],
      'user': ['user']
    };
    
    return roleHierarchy[state.user.role]?.includes(requiredRole) || false;
  };

  return (
    <AuthContext.Provider value={{
      ...state,
      login,
      logout,
      hasRole
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
