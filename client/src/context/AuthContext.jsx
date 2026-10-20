import React, { createContext, useContext, useState, useEffect } from 'react';
import { useLazyQuery, useMutation } from '@apollo/client';
import { apolloClient } from '../apollo/client';
import { GET_ME } from '../apollo/queries';
import { LOGIN_MUTATION, REGISTER_MUTATION, GOOGLE_LOGIN_MUTATION } from '../apollo/mutations';
import { jwtDecode } from 'jwt-decode';
import { signInWithGoogleFirebase, signOut as firebaseSignOut } from '../config/firebase';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem('safar_token') || localStorage.getItem('travel100_token'));
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // In-Page Auth Modal state
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalCallback, setAuthModalCallback] = useState(null);

  const [fetchMe, { data: meData, error: meError }] = useLazyQuery(GET_ME, {
    fetchPolicy: 'network-only',
  });

  const [loginMutation] = useMutation(LOGIN_MUTATION);
  const [registerMutation] = useMutation(REGISTER_MUTATION);
  const [googleLoginMutation] = useMutation(GOOGLE_LOGIN_MUTATION);

  useEffect(() => {
    if (token) {
      fetchMe();
    } else {
      setLoading(false);
    }
  }, [token, fetchMe]);

  useEffect(() => {
    if (meData?.me) {
      setUser(meData.me);
      setLoading(false);
    } else if (meError) {
      logout();
      setLoading(false);
    }
  }, [meData, meError]);

  const saveAuthSession = (tokenData, userData) => {
    localStorage.setItem('safar_token', tokenData);
    localStorage.removeItem('travel100_token');
    setToken(tokenData);
    setUser(userData);

    // If an action was pending when modal opened, execute it now!
    if (authModalCallback) {
      authModalCallback(userData);
      setAuthModalCallback(null);
    }
    setIsAuthModalOpen(false);
  };

  const openAuthModal = (callback = null) => {
    setAuthModalCallback(() => callback);
    setIsAuthModalOpen(true);
  };

  const closeAuthModal = () => {
    setIsAuthModalOpen(false);
    setAuthModalCallback(null);
  };

  const login = async (email, password) => {
    const res = await loginMutation({ variables: { email, password } });
    if (res?.data?.login) {
      saveAuthSession(res.data.login.token, res.data.login.user);
      return res.data.login.user;
    }
  };

  const register = async (name, email, password, phone) => {
    const res = await registerMutation({ variables: { name, email, password, phone } });
    if (res?.data?.register) {
      saveAuthSession(res.data.register.token, res.data.register.user);
      return res.data.register.user;
    }
  };

  const handleGoogleAuth = async (customProfile = null) => {
    try {
      let idToken = 'google_token_' + Date.now();
      let name = '';
      let email = '';
      let picture = '';

      if (customProfile && customProfile.email) {
        // Direct authentic user profile provided by user
        name = customProfile.name || customProfile.email.split('@')[0];
        email = customProfile.email;
        picture = customProfile.picture || '';
      } else {
        // Trigger Live Firebase Google Auth Popup
        const fbResult = await signInWithGoogleFirebase();
        if (fbResult.success && fbResult.user) {
          idToken = fbResult.user.idToken || idToken;
          name = fbResult.user.name;
          email = fbResult.user.email;
          picture = fbResult.user.avatar || '';
        } else {
          // Do NOT invent fake dummy user! Throw the real error
          const errMsg = fbResult.errorMessage || 'Google authentication could not be completed.';
          throw new Error(errMsg);
        }
      }

      if (!email) {
        throw new Error('Valid Google email is required to sign in.');
      }

      const res = await googleLoginMutation({
        variables: {
          idToken,
          name: name || email.split('@')[0],
          email: email.trim().toLowerCase(),
          picture,
        },
      });

      if (res?.data?.googleLogin) {
        saveAuthSession(res.data.googleLogin.token, res.data.googleLogin.user);
        return res.data.googleLogin.user;
      }
    } catch (err) {
      console.error('Google Auth Error:', err);
      throw err;
    }
  };

  const logout = () => {
    localStorage.removeItem('safar_token');
    localStorage.removeItem('travel100_token');
    try {
      apolloClient.clearStore().catch(() => {});
    } catch (e) {}
    try {
      firebaseSignOut();
    } catch (e) {}
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        isAuthenticated: !!user,
        loading,
        isAuthModalOpen,
        openAuthModal,
        closeAuthModal,
        login,
        register,
        handleGoogleAuth,
        setAuthSession: saveAuthSession,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
