import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Input, Button, Alert } from '../components/ui/Input';
import { Loader } from 'lucide-react';
import Mark from '../components/ui/Mark';
import { API_URL } from '../config';

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, refreshUser } = useAuth();

  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showResend, setShowResend] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const token = params.get('token');
    const urlError = params.get('error');

    if (token) {
      // OAuth success: store the token and bootstrap the session *client-side*
      // (no full page reload — avoids tearing down the socket/HMR connection
      // mid-navigation), then route by completeness instead of bouncing through
      // /browse → /complete-profile.
      localStorage.setItem('token', token);
      refreshUser().then((u) => {
        navigate(u?.isProfileComplete ? '/browse' : '/complete-profile', { replace: true });
      });
    }

    if (urlError) {
      setError('Authentication failed via provider.');
    }
  }, [location, refreshUser, navigate]);

  // OAuth lands here with ?token=...; the useEffect above stores it and
  // bootstraps the session. Show a spinner (not the login form) meanwhile,
  // otherwise the form flashes for ~1s before the redirect.
  const isOAuthCallback = new URLSearchParams(location.search).has('token');

  const successMessage = location.state?.message;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setShowResend(false);
    
    const result = await login(formData.username, formData.password);
    
    setLoading(false);
    
    if (result.success) {
      const from = location.state?.from?.pathname || '/browse';
      navigate(from, { replace: true });
    } else {
      setError(result.error);
      if (result.code === 'EMAIL_NOT_VERIFIED') {
        setShowResend(true);
      }
    }
  };

  if (isOAuthCallback) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Loader className="w-8 h-8 text-primary-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="card max-w-md w-full transition-colors duration-200">
        <div className="text-center mb-8">
          <Mark className="mx-auto mb-3 h-9 w-9 text-primary-700" />
          <h1 className="text-3xl text-gray-900 dark:text-white">Welcome back</h1>
          <p className="text-gray-600 dark:text-gray-400">Sign in to continue</p>
        </div>

        {successMessage && <Alert type="success">{successMessage}</Alert>}
        
        {error && (
          <Alert type="error">
            {error}
            {showResend && (
              <Link 
                to="/resend-verification" 
                className="block mt-2 text-sm underline hover:no-underline"
              >
                Resend verification email
              </Link>
            )}
          </Alert>
        )}

        {/* Section OAuth - Adaptation Dark Mode */}
        <div className="space-y-3 mb-6">
          <a
            href={`${API_URL}/auth/google`}
            className="flex items-center justify-center w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-md shadow-sm text-sm font-medium text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
          >
            <svg className="h-5 w-5 mr-2" viewBox="0 0 24 24" aria-hidden="true">
              <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.4h6.5a5.6 5.6 0 0 1-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.7z"/>
              <path fill="#34A853" d="M12 24c3.2 0 5.9-1.1 7.9-2.9l-3.9-3c-1.1.7-2.4 1.2-4 1.2-3.1 0-5.7-2.1-6.6-4.9H1.4v3.1A12 12 0 0 0 12 24z"/>
              <path fill="#FBBC05" d="M5.4 14.4a7.2 7.2 0 0 1 0-4.8V6.5H1.4a12 12 0 0 0 0 11l4-3.1z"/>
              <path fill="#EA4335" d="M12 4.8c1.7 0 3.3.6 4.5 1.7l3.4-3.4A12 12 0 0 0 1.4 6.5l4 3.1C6.3 6.8 8.9 4.8 12 4.8z"/>
            </svg>
            Continue with Google
          </a>
          
          <a
            href={`${API_URL}/auth/github`}
            className="flex items-center justify-center w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-md shadow-sm text-sm font-medium text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
          >
            <svg className="h-5 w-5 mr-2" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2C6.5 2 2 6.6 2 12.2c0 4.5 2.9 8.3 6.9 9.6.5.1.7-.2.7-.5v-1.8c-2.8.6-3.4-1.2-3.4-1.2-.4-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.6 2.4 1.1 3 .9.1-.7.4-1.1.6-1.4-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.5 9.5 0 0 1 5 0c2-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.3 4.7-4.6 5 .4.3.7 1 .7 2v2.9c0 .3.2.6.7.5 4-1.3 6.9-5.1 6.9-9.6C22 6.6 17.5 2 12 2z"/>
            </svg>
            Continue with GitHub
          </a>
        </div>

        <div className="relative mb-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-300 dark:border-gray-700"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-white dark:bg-gray-900 text-gray-500 dark:text-gray-400 transition-colors">Or continue with email</span>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <Input
            label="Username or Email"
            name="username"
            value={formData.username}
            onChange={handleChange}
            placeholder="johndoe"
            autoComplete="username"
            required
          />

          <Input
            label="Password"
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="••••••••"
            autoComplete="current-password"
            required
          />

          <div className="flex justify-end mb-4">
            <Link 
              to="/forgot-password" 
              className="text-sm text-primary-500 hover:underline"
            >
              Forgot password?
            </Link>
          </div>

          <Button type="submit" loading={loading} className="w-full cursor-pointer">
            Sign In
          </Button>
        </form>

        <p className="text-center text-gray-600 dark:text-gray-400 mt-6 transition-colors">
          Don't have an account?{' '}
          <Link to="/register" className="text-primary-500 hover:underline font-medium">
            Create one
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;