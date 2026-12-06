import { Routes, Route, Link, NavLink, useNavigate, useLocation, Navigate } from 'react-router-dom';
import { useState } from 'react';
import { Bell, MessageCircle, User, LogOut, Menu, X, Compass, MapPin, Search, Heart, Eye } from 'lucide-react';
import Mark from './components/ui/Mark';
// Context
import { AuthProvider, useAuth } from './context/AuthContext';
import { SocketProvider, useSocket } from './context/SocketContext';
import { CallProvider } from './context/CallContext';
import { FeedbackProvider } from './context/FeedbackContext';
// Route guards
import { PrivateRoute, GuestRoute, CompleteProfileRoute } from './components/PrivateRoute';
// Components
import ThemeToggle from './components/ui/ThemeToggle';
import VideoCallModal from './components/chat/VideoCallModal';
// Pages
import Login from './pages/Login';
import Register from './pages/Register';
import VerifyEmail from './pages/VerifyEmail';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import ResendVerification from './pages/ResendVerification';
import CompleteProfile from './pages/CompleteProfile';
import Profile from './pages/Profile';
import Browse from './pages/Browse';
import SearchPage from './pages/SearchPage';
import UserProfile from './pages/UserProfile';
import Likes from './pages/Likes';
import Visitors from './pages/Visitors';
import Blocked from './pages/Blocked';
import Chat from './pages/Chat';
import Notifications from './pages/Notifications';
import MapPage from './pages/MapPage';

// Home page
const Home = () => {
  const { isAuthenticated } = useAuth();
  if (isAuthenticated) {
    return <Navigate to="/browse" replace />;
  }
  return (
    <div className="mx-auto max-w-2xl py-16 sm:py-28">
      <Mark className="h-10 w-10 text-primary-700" />
      <h1 className="mt-6 text-5xl leading-[1.05] sm:text-6xl">
        Meet someone who likes you back.
      </h1>
      <p className="mt-6 max-w-lg text-lg text-gray-600 dark:text-gray-400">
        Browse by distance, shared interests and fame. A mutual like is what opens the conversation.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link to="/register" className="btn-primary px-5 py-2.5">Create account</Link>
        <Link to="/login" className="btn-outline px-5 py-2.5">Sign in</Link>
      </div>
    </div>
  );
};

const NotFound = () => (
  <div className="text-center py-20">
    <h1 className="text-6xl font-bold text-gray-300 dark:text-gray-600">404</h1>
    <p className="text-xl text-gray-500 dark:text-gray-400 mt-4">Page not found</p>
    <Link to="/" className="btn-primary mt-6 inline-block">Go Home</Link>
  </div>
);

const navLinkClass = ({ isActive }) =>
  `flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
    isActive
      ? 'bg-gray-200/80 text-gray-900 dark:bg-gray-800 dark:text-white'
      : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-white'
  }`;

const appNav = [
  { to: '/browse', label: 'Discover', icon: Compass },
  { to: '/search', label: 'Search', icon: Search },
  { to: '/likes', label: 'Likes', icon: Heart },
  { to: '/visitors', label: 'Visitors', icon: Eye },
  { to: '/map', label: 'Map', icon: MapPin },
];

// Header component with auth and notifications
const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isAuthenticated, isProfileComplete, logout } = useAuth();
  const navigate = useNavigate();
  const { unreadMessages, unreadNotifications } = useSocket();

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    // Ajout de "dark:bg-gray-900 dark:border-gray-800" pour le header
    <header className="bg-white dark:bg-gray-900 border-b dark:border-gray-800 sticky top-0 z-50 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to={!isAuthenticated ? '/' : (isProfileComplete ? '/browse' : '/complete-profile')} className="flex items-center gap-2">
            <Mark className="h-7 w-7 text-gray-900 dark:text-white" />
            <span className="font-heading text-xl text-gray-900 dark:text-white">Matcha</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {isAuthenticated ? (
              <>
                {/* App nav links appear only once the profile is complete — during
                    the mandatory completion step we show a minimal header (theme +
                    logout) like onboarding flows in pro apps, so no links bounce back. */}
                {isProfileComplete && (
                  <>
                    {appNav.map(({ to, label, icon: Icon }) => (
                      <NavLink key={to} to={to} title={label} className={(state) => `${navLinkClass(state)} lg:px-2`}>
                        <Icon className="h-4 w-4 shrink-0" />
                        {label}
                      </NavLink>
                    ))}
                    <Link to="/chat" className="relative rounded-lg p-2 text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-white" title="Messages">
                      <MessageCircle className="h-6 w-6" />
                      {unreadMessages > 0 && (
                        <span className="absolute top-1 right-1 h-2.5 w-2.5 bg-red-500 rounded-full ring-2 ring-white dark:ring-gray-900"></span>
                      )}
                    </Link>
                    <Link to="/notifications" className="relative text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                      <Bell className="h-6 w-6" />
                      {unreadNotifications > 0 && (
                        <span className="absolute top-1 right-2 h-2.5 w-2.5 bg-red-500 rounded-full ring-2 ring-white dark:ring-gray-900"></span>
                      )}
                    </Link>
                    <Link to="/profile" className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                      <User className="h-6 w-6" />
                    </Link>

                    <div className="w-px h-6 bg-gray-200 dark:bg-gray-700 mx-2" />
                  </>
                )}

                <ThemeToggle />
                
                <button
                  onClick={handleLogout}
                  className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                  title="Logout"
                >
                  <LogOut className="h-6 w-6" />
                </button>
              </>
            ) : (
              <>
                <ThemeToggle />
                <Link to="/login" className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white px-4 py-2 transition-colors">
                  Login
                </Link>
                <Link to="/register" className="btn-primary">
                  Register
                </Link>
              </>
            )}
          </nav>

          {/* Mobile menu button */}
          <div className="flex items-center gap-2 lg:hidden">
            <ThemeToggle />
            <button
              className="p-2 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="lg:hidden py-4 border-t dark:border-gray-800">
            <div className="flex flex-col space-y-1">
              {isAuthenticated ? (
                <>
                  {isProfileComplete && (
                    <>
                      {appNav.map(({ to, label, icon: Icon }) => (
                        <NavLink key={to} to={to} className={navLinkClass} onClick={() => setIsMenuOpen(false)}>
                          <Icon className="h-5 w-5" />
                          {label}
                        </NavLink>
                      ))}
                      <Link to="/chat" className="flex items-center justify-between rounded-lg px-3 py-2 text-gray-600 transition-colors hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800" onClick={() => setIsMenuOpen(false)}>
                        <span className="flex items-center gap-2"><MessageCircle className="h-5 w-5" /> Messages</span>
                        {unreadMessages > 0 && <span className="h-2.5 w-2.5 bg-red-500 rounded-full"></span>}
                      </Link>
                      <Link to="/notifications" className="px-3 py-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg flex items-center justify-between transition-colors" onClick={() => setIsMenuOpen(false)}>
                        <span className="flex items-center"><Bell className="h-5 w-5 mr-2" /> Notifications</span>
                        {unreadNotifications > 0 && <span className="h-2.5 w-2.5 bg-red-500 rounded-full"></span>}
                      </Link>
                      <Link to="/profile" className="px-3 py-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg flex items-center transition-colors" onClick={() => setIsMenuOpen(false)}>
                        <User className="h-5 w-5 mr-2" /> Profile
                      </Link>
                      <hr className="my-2 dark:border-gray-800" />
                    </>
                  )}
                  <button
                    onClick={() => { handleLogout(); setIsMenuOpen(false); }}
                    className="px-3 py-2 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg flex items-center w-full text-left transition-colors"
                  >
                    <LogOut className="h-5 w-5 mr-2" /> Logout
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="px-3 py-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors" onClick={() => setIsMenuOpen(false)}>
                    Login
                  </Link>
                  <Link to="/register" className="px-3 py-2 text-primary-500 hover:bg-primary-50 dark:hover:bg-primary-900/20 rounded-lg font-medium transition-colors" onClick={() => setIsMenuOpen(false)}>
                    Register
                  </Link>
                </>
              )}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

// Footer component
const Footer = () => (
  <footer className="border-t border-gray-200 dark:border-gray-800">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
      <span className="font-heading text-base text-gray-900 dark:text-white">Matcha</span>
      <span>© {new Date().getFullYear()}</span>
    </div>
  </footer>
);

const Layout = ({ children }) => {
  const { isAuthenticated } = useAuth();
  const { pathname } = useLocation();
  const fullBleed = pathname === '/chat' || pathname === '/map';

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-950 transition-colors">
      <Header />
      <main className="flex-1">
        {fullBleed ? children : (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {children}
          </div>
        )}
      </main>
      {!isAuthenticated && <Footer />}
      <VideoCallModal />
    </div>
  );
};

// App with routes
const AppRoutes = () => {
  return (
    <Layout>
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<Home />} />

        {/* Guest only routes */}
        <Route path="/login" element={<GuestRoute><Login /></GuestRoute>} />
        <Route path="/register" element={<GuestRoute><Register /></GuestRoute>} />
        <Route path="/forgot-password" element={<GuestRoute><ForgotPassword /></GuestRoute>} />
        <Route path="/reset-password" element={<ResetPassword />} />

        {/* Email verification (accessible to all) */}
        <Route path="/verify-email" element={<VerifyEmail />} />
        <Route path="/resend-verification" element={<ResendVerification />} />

        {/* Protected routes (requires login) */}
        <Route path="/complete-profile" element={<PrivateRoute><CompleteProfile /></PrivateRoute>} />
        <Route path="/profile" element={<CompleteProfileRoute><Profile /></CompleteProfileRoute>} />

        {/* Protected routes (requires complete profile) */}
        <Route path="/browse" element={<CompleteProfileRoute><Browse /></CompleteProfileRoute>} />
        <Route path="/search" element={<CompleteProfileRoute><SearchPage /></CompleteProfileRoute>} />
        <Route path="/profile/:userId" element={<CompleteProfileRoute><UserProfile /></CompleteProfileRoute>} />
        <Route path="/likes" element={<CompleteProfileRoute><Likes /></CompleteProfileRoute>} />
        <Route path="/visitors" element={<CompleteProfileRoute><Visitors /></CompleteProfileRoute>} />
        <Route path="/blocked" element={<CompleteProfileRoute><Blocked /></CompleteProfileRoute>} />
        <Route path="/chat" element={<CompleteProfileRoute><Chat /></CompleteProfileRoute>} />
        <Route path="/notifications" element={<CompleteProfileRoute><Notifications /></CompleteProfileRoute>} />
        <Route path="/map" element={<CompleteProfileRoute><MapPage /></CompleteProfileRoute>} />

        {/* 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  );
};

// Main App with providers
function App() {
  return (
    <FeedbackProvider>
      <AuthProvider>
        <SocketProvider>
          <CallProvider>
            <AppRoutes />
          </CallProvider>
        </SocketProvider>
      </AuthProvider>
    </FeedbackProvider>
  );
}

export default App;