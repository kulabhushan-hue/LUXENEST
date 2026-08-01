const SIGNUP = (() => {
  let currentMode = 'login';
  let modalRoot = null;
  let backdrop = null;
  let activeForm = null;

  const createBackdrop = () => {
    if (backdrop) return backdrop;
    backdrop = document.createElement('div');
    backdrop.className = 'login-modal-backdrop';
    backdrop.setAttribute('aria-hidden', 'true');
    backdrop.innerHTML = `
      <div class="login-modal" role="dialog" aria-modal="true" aria-labelledby="authTitle" aria-describedby="authSubtitle">
        <button class="login-close" type="button" aria-label="Close auth modal">×</button>
        <div class="login-modal__header">
          <h2 class="login-modal__title" id="authTitle">Welcome Back</h2>
          <p class="login-modal__subtitle" id="authSubtitle">Sign in to your LuxeNest account.</p>
        </div>
        <form class="login-form" id="loginForm">
          <div class="login-field">
            <label class="login-field__label" for="loginEmail">Email</label>
            <input id="loginEmail" type="email" placeholder="Enter your email" autocomplete="email" required />
            <div class="auth-error" data-error-for="loginEmail"></div>
          </div>
          <div class="login-field">
            <label class="login-field__label" for="loginPassword">Password</label>
            <div class="login-input-wrap">
              <input id="loginPassword" type="password" placeholder="Enter your password" autocomplete="current-password" required />
              <button class="login-password-toggle" type="button" aria-label="Show password">👁</button>
            </div>
            <div class="auth-error" data-error-for="loginPassword"></div>
          </div>
          <div class="login-row">
            <label class="login-checkbox">
              <input type="checkbox" />
              <span>Remember Me</span>
            </label>
            <a href="#" class="login-link" data-action="forgot">Forgot Password?</a>
          </div>
          <button class="login-submit" type="submit">Login</button>
          <div class="login-divider"><span>OR</span></div>
          <button class="login-social login-social--google" type="button" data-provider="google" data-original-text='Continue with Google'>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M21.6 12.23c0-.79-.07-1.54-.2-2.27H12v4.3h5.38a4.6 4.6 0 0 1-2 3.02v2.5h3.24c1.9-1.75 2.98-4.33 2.98-7.55Z"></path><path fill="#34A853" d="M12 22c2.7 0 4.96-.9 6.62-2.43l-3.24-2.5c-.9.6-2.05.96-3.38.96-2.6 0-4.8-1.76-5.59-4.12H2.95v2.59A10 10 0 0 0 12 22Z"></path><path fill="#FBBC05" d="M6.41 13.91A6.02 6.02 0 0 1 6.41 10.1V7.51H2.95a10 10 0 0 0 0 12.8l3.46-2.4Z"></path><path fill="#EA4335" d="M12 6.04c1.47 0 2.8.5 3.84 1.49l2.88-2.88A9.97 9.97 0 0 0 12 2a10 10 0 0 0-9.05 5.51l3.46 2.59C7.2 7.8 9.4 6.04 12 6.04Z"></path></svg>
            Continue with Google
          </button>
          <button class="login-social login-social--facebook" type="button" data-provider="facebook" data-original-text='Continue with Facebook'>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#1877F2" d="M13.2 22v-9.2h3.1l.46-3.6H13.2V5.2c0-1.04.29-1.75 1.78-1.75h1.9V.15c-.33-.04-1.45-.14-2.76-.14-2.73 0-4.6 1.67-4.6 4.74v2.65H5.6v3.6h3.1V22h4.5Z"></path></svg>
            Continue with Facebook
          </button>
          <button class="login-social login-social--twitter" type="button" data-provider="twitter" data-original-text='Continue with X (Twitter)'>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#000" d="M18.9 2H22l-6.7 7.7L23.3 22h-5.9l-4.6-6.1L7.7 22H4.6l7.2-8.3L.7 2h6l4.2 5.5L18.9 2Z"></path></svg>
            Continue with X (Twitter)
          </button>
          <p class="login-footer">New to LuxeNest? <a href="#" class="login-link" data-action="signup">Create Account</a></p>
        </form>
      </div>
    `;
    document.body.appendChild(backdrop);
    return backdrop;
  };

  const createSignupForm = () => {
    if (modalRoot) modalRoot.remove();
    modalRoot = document.createElement('div');
    modalRoot.className = 'login-modal-backdrop';
    modalRoot.setAttribute('aria-hidden', 'false');
    modalRoot.innerHTML = `
      <div class="login-modal" role="dialog" aria-modal="true" aria-labelledby="signupTitle" aria-describedby="signupSubtitle">
        <button class="login-close" type="button" aria-label="Close sign up modal">×</button>
        <div class="login-modal__header">
          <h2 class="login-modal__title" id="signupTitle">Create Account</h2>
          <p class="login-modal__subtitle" id="signupSubtitle">Join LuxeNest and start crafting unforgettable gifts.</p>
        </div>
        <form class="login-form" id="signupForm">
          <div class="login-field">
            <label class="login-field__label" for="signupName">Full Name</label>
            <input id="signupName" type="text" placeholder="Enter your full name" required />
            <div class="auth-error" data-error-for="signupName"></div>
          </div>
          <div class="login-field">
            <label class="login-field__label" for="signupEmail">Email</label>
            <input id="signupEmail" type="email" placeholder="Enter your email" required />
            <div class="auth-error" data-error-for="signupEmail"></div>
          </div>
          <div class="login-field">
            <label class="login-field__label" for="signupPhone">Phone Number</label>
            <input id="signupPhone" type="tel" placeholder="Enter your phone number" required />
            <div class="auth-error" data-error-for="signupPhone"></div>
          </div>
          <div class="login-field">
            <label class="login-field__label" for="signupPassword">Password</label>
            <div class="login-input-wrap">
              <input id="signupPassword" type="password" placeholder="Create a strong password" required />
              <button class="login-password-toggle" type="button" aria-label="Show password">👁</button>
            </div>
            <div class="password-strength" aria-hidden="true"><span></span><span></span><span></span><span></span></div>
            <div class="auth-error" data-error-for="signupPassword"></div>
          </div>
          <div class="login-field">
            <label class="login-field__label" for="signupConfirm">Confirm Password</label>
            <div class="login-input-wrap">
              <input id="signupConfirm" type="password" placeholder="Confirm your password" required />
              <button class="login-password-toggle" type="button" aria-label="Show password">👁</button>
            </div>
            <div class="auth-error" data-error-for="signupConfirm"></div>
          </div>
          <button class="login-submit" type="submit">Create Account</button>
          <p class="login-footer">Already have an account? <a href="#" class="login-link" data-action="login">Login</a></p>
        </form>
      </div>
    `;
    document.body.appendChild(modalRoot);
    modalRoot.classList.add('is-open');
    setTimeout(() => attachSignupHandlers(), 0);
    return modalRoot;
  };

  const showLoginForm = () => {
    currentMode = 'login';
    if (modalRoot) {
      modalRoot.remove();
      modalRoot = null;
    }
    backdrop = createBackdrop();
    backdrop.classList.add('is-open');
    const title = backdrop.querySelector('.login-modal__title');
    const subtitle = backdrop.querySelector('.login-modal__subtitle');
    if (title) title.textContent = 'Welcome Back';
    if (subtitle) subtitle.textContent = 'Sign in to your LuxeNest account.';
    attachLoginHandlers();
  };

  const showSignupForm = () => {
    currentMode = 'signup';
    if (backdrop) {
      backdrop.classList.add('is-closing');
      setTimeout(() => {
        backdrop.remove();
        backdrop = null;
        createSignupForm();
      }, 220);
    } else {
      createSignupForm();
    }
  };

  const setError = (fieldId, message) => {
    const target = document.querySelector(`[data-error-for="${fieldId}"]`);
    if (target) target.textContent = message;
  };

  const clearErrors = () => {
    document.querySelectorAll('.auth-error').forEach((el) => {
      el.textContent = '';
    });
  };

  const showToast = (title, message) => {
    const existing = document.querySelector('.auth-toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'auth-toast';
    toast.innerHTML = `
      <div class="auth-toast__icon">✓</div>
      <div class="auth-toast__content">
        <div class="auth-toast__title">${title}</div>
        <div class="auth-toast__message">${message}</div>
      </div>
      <button class="auth-toast__close" type="button" aria-label="Close notification">×</button>
    `;
    document.body.appendChild(toast);

    requestAnimationFrame(() => toast.classList.add('is-visible'));

    toast.querySelector('.auth-toast__close').addEventListener('click', () => {
      toast.classList.remove('is-visible');
      setTimeout(() => toast.remove(), 220);
    });

    setTimeout(() => {
      toast.classList.remove('is-visible');
      setTimeout(() => toast.remove(), 220);
    }, 3000);
  };

  const validatePassword = (value) => {
    const checks = [/.{8,}/, /[A-Z]/, /[a-z]/, /[0-9]/, /[^A-Za-z0-9]/];
    return checks.every((rule) => rule.test(value));
  };

  const updatePasswordStrength = (value) => {
    const bars = document.querySelectorAll('.password-strength span');
    const score = [/.{8,}/, /[A-Z]/, /[a-z]/, /[0-9]/, /[^A-Za-z0-9]/].filter((rule) => rule.test(value)).length;
    bars.forEach((bar, index) => {
      bar.classList.toggle('active', index < score);
    });
  };

  const validateSignup = () => {
    clearErrors();
    const name = document.getElementById('signupName').value.trim();
    const email = document.getElementById('signupEmail').value.trim();
    const phone = document.getElementById('signupPhone').value.trim();
    const password = document.getElementById('signupPassword').value;
    const confirm = document.getElementById('signupConfirm').value;
    let valid = true;

    if (!name) {
      setError('signupName', 'Full name is required.');
      valid = false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('signupEmail', 'Please enter a valid email address.');
      valid = false;
    }
    if (!/^\+?[0-9\s-]{7,15}$/.test(phone)) {
      setError('signupPhone', 'Please enter a valid phone number.');
      valid = false;
    }
    if (!validatePassword(password)) {
      setError('signupPassword', 'Use 8+ characters with uppercase, lowercase, number, and special character.');
      valid = false;
    }
    if (!confirm) {
      setError('signupConfirm', 'Please confirm your password.');
      valid = false;
    } else if (password !== confirm) {
      setError('signupConfirm', 'Passwords do not match.');
      valid = false;
    }
    return valid;
  };

  const handleSignupSubmit = async (event) => {
    event.preventDefault();
    if (!validateSignup()) return;

    const submitButton = document.querySelector('#signupForm .login-submit');
    if (submitButton) {
      submitButton.disabled = true;
      submitButton.innerHTML = '<span class="auth-spinner"></span> Creating account...';
    }

    const name = document.getElementById('signupName').value.trim();
    const email = document.getElementById('signupEmail').value.trim();
    const phone = document.getElementById('signupPhone').value.trim();
    const password = document.getElementById('signupPassword').value;

    try {
      const authInstance = window.auth;
      if (!authInstance) {
        throw new Error('Firebase auth is not initialized.');
      }

      const credentials = await authInstance.createUserWithEmailAndPassword(email, password);
      const userProfile = credentials.user || { uid: credentials.uid, email, displayName: name };
      if (userProfile.updateProfile) {
        await userProfile.updateProfile({ displayName: name });
      }
      if (window.db) {
        await window.db.collection('users').doc(userProfile.uid).set({
          uid: userProfile.uid,
          name,
          email,
          phone,
          provider: 'email',
          createdAt: new Date().toISOString(),
          lastLogin: new Date().toISOString(),
          photoURL: userProfile.photoURL || ''
        }, { merge: true });
      }
      AUTH.saveAuthUser({ uid: userProfile.uid, name, email, phone, provider: 'email', photoURL: userProfile.photoURL || '' });
      showToast('Successfully Registered!', 'Welcome to LuxeNest.');
      closeModal();
    } catch (error) {
      const message = error.message || 'Registration failed.';
      if (message.includes('already')) {
        setError('signupEmail', 'An account with this email already exists.');
      } else if (message.includes('weak')) {
        setError('signupPassword', 'Password is too weak.');
      } else if (message.includes('network')) {
        setError('signupEmail', 'Network error. Please try again.');
      } else {
        setError('signupEmail', message);
      }
    } finally {
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.innerHTML = 'Create Account';
      }
    }
  };

  const handleLoginSubmit = async (event) => {
    event.preventDefault();
    clearErrors();

    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;
    const submitButton = document.querySelector('#loginForm .login-submit');

    if (!email) {
      setError('loginEmail', 'Email is required.');
      return;
    }
    if (!password) {
      setError('loginPassword', 'Password is required.');
      return;
    }

    if (submitButton) {
      submitButton.disabled = true;
      submitButton.innerHTML = '<span class="auth-spinner"></span> Logging In...';
    }

    try {
      const authInstance = window.auth;
      if (!authInstance) {
        throw new Error('Firebase auth is not initialized.');
      }

      const result = await authInstance.signInWithEmailAndPassword(email, password);
      const userData = {
        uid: result.user.uid || result.user.id || `local-${Date.now()}`,
        name: result.user.displayName || email.split('@')[0],
        email: result.user.email || email,
        provider: 'email',
        photoURL: result.user.photoURL || ''
      };
      AUTH.saveAuthUser(userData);
      showToast('Successfully Logged In!', 'Welcome back to LuxeNest.');
      closeModal();
    } catch (error) {
      const message = error.message || 'Login failed.';
      const errorBox = document.querySelector('[data-error-for="loginPassword"]');
      if (message.includes('wrong') || message.includes('password')) {
        setError('loginPassword', 'Wrong password. Please try again.');
      } else if (message.includes('not-found')) {
        setError('loginEmail', 'Email not found. Please create an account.');
      } else if (message.includes('network')) {
        setError('loginEmail', 'Network error. Please check your connection.');
      } else {
        setError('loginEmail', message);
      }
    } finally {
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.innerHTML = 'Login';
      }
    }
  };

  const attachLoginHandlers = () => {
    const form = document.getElementById('loginForm');
    if (form) {
      form.addEventListener('submit', handleLoginSubmit);
    }
    backdrop.querySelectorAll('[data-provider]').forEach((button) => {
      button.addEventListener('click', () => AUTH.loginWithProvider(button.dataset.provider));
    });
    backdrop.querySelectorAll('[data-action]').forEach((element) => {
      element.addEventListener('click', (event) => {
        event.preventDefault();
        if (element.dataset.action === 'signup') showSignupForm();
        if (element.dataset.action === 'forgot') showForgotPassword();
      });
    });
    backdrop.querySelector('.login-close').addEventListener('click', closeModal);
    backdrop.querySelectorAll('.login-password-toggle').forEach((toggle) => {
      toggle.addEventListener('click', () => {
        const input = toggle.closest('.login-input-wrap').querySelector('input');
        const isPassword = input.type === 'password';
        input.type = isPassword ? 'text' : 'password';
      });
    });
  };

  const attachSignupHandlers = () => {
    if (!modalRoot) return;

    const form = document.getElementById('signupForm');
    const password = document.getElementById('signupPassword');
    const confirm = document.getElementById('signupConfirm');
    if (form) form.addEventListener('submit', handleSignupSubmit);
    if (password) {
      password.addEventListener('input', (event) => updatePasswordStrength(event.target.value));
    }
    if (confirm) {
      confirm.addEventListener('input', () => {
        const passwordValue = document.getElementById('signupPassword').value;
        const confirmValue = confirm.value;
        if (passwordValue && confirmValue && passwordValue !== confirmValue) {
          setError('signupConfirm', 'Passwords do not match.');
        } else {
          setError('signupConfirm', '');
        }
      });
    }

    const closeButton = modalRoot.querySelector('.login-close');
    if (closeButton) closeButton.addEventListener('click', closeModal);

    modalRoot.querySelectorAll('[data-action]').forEach((element) => {
      element.addEventListener('click', (event) => {
        event.preventDefault();
        if (element.dataset.action === 'login') showLoginForm();
      });
    });

    modalRoot.querySelectorAll('.login-password-toggle').forEach((toggle) => {
      toggle.addEventListener('click', () => {
        const input = toggle.closest('.login-input-wrap').querySelector('input');
        const isPassword = input.type === 'password';
        input.type = isPassword ? 'text' : 'password';
      });
    });
  };

  const showForgotPassword = () => {
    const existing = document.querySelector('.forgot-password-modal');
    if (existing) existing.remove();
    const forgot = document.createElement('div');
    forgot.className = 'login-modal-backdrop forgot-password-modal';
    forgot.innerHTML = `
      <div class="login-modal" role="dialog" aria-modal="true">
        <button class="login-close" type="button" aria-label="Close forgot password modal">×</button>
        <div class="login-modal__header">
          <h2 class="login-modal__title">Reset Password</h2>
          <p class="login-modal__subtitle">Enter your email and we will send a reset link.</p>
        </div>
        <form class="login-form" id="forgotForm">
          <div class="login-field">
            <label class="login-field__label" for="forgotEmail">Email</label>
            <input id="forgotEmail" type="email" placeholder="Enter your email" required />
          </div>
          <button class="login-submit" type="submit">Send Reset Link</button>
        </form>
      </div>
    `;
    document.body.appendChild(forgot);
    forgot.classList.add('is-open');
    forgot.querySelector('.login-close').addEventListener('click', () => forgot.remove());
    forgot.querySelector('#forgotForm').addEventListener('submit', async (event) => {
      event.preventDefault();
      const email = document.getElementById('forgotEmail').value.trim();
      try {
        if (window.auth) {
          await window.auth.sendPasswordResetEmail(email);
        }
        const message = forgot.querySelector('.login-modal__subtitle');
        if (message) message.textContent = 'Reset link sent. Please check your inbox.';
      } catch (error) {
        const message = forgot.querySelector('.login-modal__subtitle');
        if (message) message.textContent = error.message || 'Unable to send reset link.';
      }
    });
  };

  const closeModal = () => {
    if (backdrop) {
      backdrop.classList.add('is-closing');
      setTimeout(() => {
        backdrop.remove();
        backdrop = null;
      }, 220);
    }
    if (modalRoot) {
      modalRoot.classList.add('is-closing');
      setTimeout(() => {
        modalRoot.remove();
        modalRoot = null;
      }, 220);
    }
    document.body.classList.remove('auth-modal-open');
  };

  const openAuthModal = () => {
    document.body.classList.add('auth-modal-open');
    showLoginForm();
  };

  const init = () => {
    const accountTrigger = document.querySelector('.account-icon');
    if (accountTrigger) {
      accountTrigger.addEventListener('click', (event) => {
        event.preventDefault();
        openAuthModal();
      });
    }
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeModal();
    });
    document.addEventListener('click', (event) => {
      const modal = document.querySelector('.login-modal');
      const backdrop = document.querySelector('.login-modal-backdrop');
      if (backdrop && modal && !modal.contains(event.target) && event.target === backdrop) {
        closeModal();
      }
    });
    AUTH.initializeAuth();
  };

  return { init, openAuthModal, closeModal, showSignupForm, showLoginForm, showForgotPassword };
})();

window.SIGNUP = SIGNUP;

document.addEventListener('DOMContentLoaded', () => {
  SIGNUP.init();
});
