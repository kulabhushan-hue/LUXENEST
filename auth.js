const AUTH = (() => {
  const storageKey = 'luxenest-auth-user';
  let currentUser = null;
  let dropdownOpen = false;

  const getAuthUser = () => {
    try {
      const raw = localStorage.getItem(storageKey);
      return raw ? JSON.parse(raw) : null;
    } catch (error) {
      return null;
    }
  };

  const saveAuthUser = (user) => {
    currentUser = user;
    localStorage.setItem(storageKey, JSON.stringify(user));
    updateNavbar();
  };

  const clearAuthUser = () => {
    currentUser = null;
    localStorage.removeItem(storageKey);
    updateNavbar();
  };

  const initialsFromName = (name = '') => {
    return name
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() || '')
      .join('');
  };

  const updateNavbar = () => {
    const trigger = document.querySelector('.account-icon');
    if (!trigger) return;

    const existingAvatar = document.querySelector('.auth-user-avatar');
    if (existingAvatar) existingAvatar.remove();

    if (!currentUser) {
      trigger.style.display = 'flex';
      trigger.removeAttribute('data-auth');
      return;
    }

    trigger.style.display = 'none';

    const wrap = document.createElement('div');
    wrap.className = 'auth-dropdown-wrap';
    wrap.innerHTML = `
      <button class="auth-user-avatar" type="button" aria-label="User menu">
        ${currentUser.photoURL ? `<img src="${currentUser.photoURL}" alt="User avatar" />` : initialsFromName(currentUser.name || currentUser.email || 'User')}
      </button>
      <div class="auth-dropdown" role="menu"></div>
    `;

    const avatarButton = wrap.querySelector('.auth-user-avatar');
    const dropdown = wrap.querySelector('.auth-dropdown');
    const menuItems = [
      { label: 'My Profile', action: 'profile' },
      { label: 'Orders', action: 'orders' },
      { label: 'Wishlist', action: 'wishlist' },
      { label: 'Settings', action: 'settings' },
      { label: 'Logout', action: 'logout' }
    ];

    menuItems.forEach((item) => {
      if (item.action === 'logout') {
        const divider = document.createElement('div');
        divider.className = 'auth-dropdown__divider';
        dropdown.appendChild(divider);
      }
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = item.label;
      btn.addEventListener('click', () => {
        if (item.action === 'logout') {
          logout();
        } else {
          dropdown.classList.remove('is-open');
        }
      });
      dropdown.appendChild(btn);
    });

    avatarButton.addEventListener('click', (event) => {
      event.stopPropagation();
      dropdownOpen = !dropdownOpen;
      dropdown.classList.toggle('is-open', dropdownOpen);
    });

    document.addEventListener('click', () => {
      dropdownOpen = false;
      dropdown.classList.remove('is-open');
    });

    trigger.parentNode.insertBefore(wrap, trigger.nextSibling);
  };

  const prepareUser = (firebaseUser, provider = 'email') => {
    const userData = {
      uid: firebaseUser.uid,
      name: firebaseUser.displayName || firebaseUser.name || firebaseUser.email?.split('@')[0] || 'LuxeNest User',
      email: firebaseUser.email || '',
      phone: firebaseUser.phoneNumber || '',
      provider,
      photoURL: firebaseUser.photoURL || '',
      createdAt: new Date().toISOString(),
      lastLogin: new Date().toISOString()
    };

    if (window.db) {
      window.db.collection('users').doc(firebaseUser.uid).set(userData, { merge: true });
    }
    saveAuthUser(userData);
  };

  const loginWithProvider = async (provider, providerData = null) => {
    const button = document.querySelector(`[data-provider="${provider}"]`);
    if (button) {
      button.disabled = true;
      button.innerHTML = '<span class="auth-spinner"></span> Authenticating...';
    }

    try {
      let result;
      const authInstance = window.auth;
      if (!authInstance) {
        throw new Error('Firebase auth is not initialized.');
      }

      if (provider === 'google') {
        if (window.firebase && window.firebase.auth && window.firebase.auth.GoogleAuthProvider) {
          result = await authInstance.signInWithPopup(new window.firebase.auth.GoogleAuthProvider());
        } else {
          throw new Error('Google sign-in is not configured yet.');
        }
      } else if (provider === 'facebook') {
        if (window.firebase && window.firebase.auth && window.firebase.auth.FacebookAuthProvider) {
          result = await authInstance.signInWithPopup(new window.firebase.auth.FacebookAuthProvider());
        } else {
          throw new Error('Facebook sign-in is not configured yet.');
        }
      } else if (provider === 'twitter') {
        if (window.firebase && window.firebase.auth && window.firebase.auth.TwitterAuthProvider) {
          result = await authInstance.signInWithPopup(new window.firebase.auth.TwitterAuthProvider());
        } else {
          throw new Error('X sign-in is not configured yet.');
        }
      } else {
        result = { user: null };
      }

      if (result.user) {
        prepareUser(result.user, provider);
      }
    } catch (error) {
      console.error(error);
    } finally {
      if (button) {
        button.disabled = false;
        button.innerHTML = button.dataset.originalText || button.textContent;
      }
    }
  };

  const logout = async () => {
    try {
      if (window.auth) {
        await window.auth.signOut();
      }
      clearAuthUser();
    } catch (error) {
      console.error(error);
    }
  };

  const initializeAuth = () => {
    currentUser = getAuthUser();
    updateNavbar();

    if (window.auth) {
      window.auth.onAuthStateChanged((user) => {
      if (user) {
        prepareUser(user, user.providerData?.[0]?.providerId || 'email');
      } else {
        clearAuthUser();
      }
      });
    }
  };

  return {
    initializeAuth,
    loginWithProvider,
    logout,
    saveAuthUser,
    clearAuthUser,
    getAuthUser
  };
})();

window.AUTH = AUTH;
