const firebaseConfig = window.LUXENEST_FIREBASE_CONFIG || {
  apiKey: "",
  authDomain: "",
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: ""
};

const initializeLocalFallback = () => {
  const storageKey = 'luxenest-local-users';
  const sessionKey = 'luxenest-local-session';

  const loadUsers = () => {
    try {
      return JSON.parse(localStorage.getItem(storageKey) || '[]');
    } catch (error) {
      return [];
    }
  };

  const persistUsers = (users) => {
    localStorage.setItem(storageKey, JSON.stringify(users));
  };

  const ensureAuth = () => {
    const listeners = [];
    const emit = (user) => listeners.forEach((listener) => listener(user));

    return {
      async createUserWithEmailAndPassword(email, password) {
        const users = loadUsers();
        if (users.some((user) => user.email.toLowerCase() === email.toLowerCase())) {
          throw { code: 'auth/email-already-in-use', message: 'An account with this email already exists.' };
        }
        const newUser = {
          uid: `local-${Date.now()}`,
          email,
          password,
          displayName: email.split('@')[0],
          photoURL: ''
        };
        users.push(newUser);
        persistUsers(users);
        localStorage.setItem(sessionKey, JSON.stringify({ uid: newUser.uid, email, displayName: newUser.displayName, photoURL: '' }));
        emit({ uid: newUser.uid, email, displayName: newUser.displayName, photoURL: '' });
        return { user: newUser };
      },
      async signInWithEmailAndPassword(email, password) {
        const users = loadUsers();
        const match = users.find((user) => user.email.toLowerCase() === email.toLowerCase());
        if (!match) {
          throw { code: 'auth/user-not-found', message: 'Email not found. Please create an account.' };
        }
        if (match.password !== password) {
          throw { code: 'auth/wrong-password', message: 'Wrong password. Please try again.' };
        }
        localStorage.setItem(sessionKey, JSON.stringify({ uid: match.uid, email: match.email, displayName: match.displayName, photoURL: match.photoURL || '' }));
        emit({ uid: match.uid, email: match.email, displayName: match.displayName, photoURL: match.photoURL || '' });
        return { user: match };
      },
      async signOut() {
        localStorage.removeItem(sessionKey);
        emit(null);
      },
      async sendPasswordResetEmail(email) {
        const users = loadUsers();
        if (!users.some((user) => user.email.toLowerCase() === email.toLowerCase())) {
          throw { code: 'auth/user-not-found', message: 'Email not found.' };
        }
        return true;
      },
      onAuthStateChanged(callback) {
        listeners.push(callback);
        const currentSession = localStorage.getItem(sessionKey);
        if (currentSession) {
          callback(JSON.parse(currentSession));
        } else {
          callback(null);
        }
        return () => {
          const index = listeners.indexOf(callback);
          if (index >= 0) listeners.splice(index, 1);
        };
      }
    };
  };

  return ensureAuth();
};

if (window.firebase && window.firebase.initializeApp) {
  if (!firebaseConfig.apiKey || !firebaseConfig.projectId || !firebaseConfig.authDomain || !firebaseConfig.appId) {
    window.auth = initializeLocalFallback();
    window.db = {
      collection(collectionName) {
        return {
          doc(id) {
            return {
              async set(data) {
                const storageKey = `luxenest-${collectionName}`;
                const records = JSON.parse(localStorage.getItem(storageKey) || '{}');
                records[id] = data;
                localStorage.setItem(storageKey, JSON.stringify(records));
              }
            };
          }
        };
      }
    };
  } else {
    firebase.initializeApp(firebaseConfig);
    window.firebaseApp = firebase.app();
    window.auth = firebase.auth();
    window.db = firebase.firestore();
  }
} else {
  window.auth = initializeLocalFallback();
  window.db = {
    collection(collectionName) {
      return {
        doc(id) {
          return {
            async set(data) {
              const storageKey = `luxenest-${collectionName}`;
              const records = JSON.parse(localStorage.getItem(storageKey) || '{}');
              records[id] = data;
              localStorage.setItem(storageKey, JSON.stringify(records));
            }
          };
        }
      };
    }
  };
}
