import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Lock, Mail, User, LogOut, ArrowRight } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import MusicAnimationLogin from '@/components/ui/MusicAnimationLogin';
import loginBackground from '@/assets/images/loginbackground.jpg';
import loginBackground2 from '@/assets/images/loginbackground2.jpg';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  
  const { login, logout, user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    
    if (!formData.password) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setIsLoading(true);
    
    try {
      const result = await login(formData.email, formData.password);
      
      if (result.success) {
        navigate('/dashboard');
      } else {
        setErrors({ general: result.error || 'Invalid email or password' });
      }
    } catch (error) {
      setErrors({ general: 'Login failed. Please try again.' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    // Reset form data after logout
    setFormData({ email: '', password: '' });
    setErrors({});
  };

  // If user is already authenticated, show account options
  if (isAuthenticated && user) {
    return (
      <div 
        className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
        style={{
          backgroundImage: `url(${loginBackground2})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          backgroundAttachment: 'fixed'
        }}
      >
        {/* Dark overlay to dim the background */}
        <div 
          className="absolute inset-0 bg-black opacity-70"
          style={{ zIndex: 1 }}
        ></div>

        {/* Music Animation Background */}
        <MusicAnimationLogin />

        {/* Animated Background Elements */}
        <div className="absolute inset-0" style={{ zIndex: 1 }}>
          {/* Floating Music Notes */}
          <div className="absolute top-20 left-10 animate-bounce" style={{ animationDelay: '0s', animationDuration: '3s' }}>
            <div className="w-4 h-4 bg-primary-400/30 rounded-full animate-pulse"></div>
          </div>
          <div className="absolute top-32 right-20 animate-bounce" style={{ animationDelay: '1s', animationDuration: '4s' }}>
            <div className="w-3 h-3 bg-primary-300/40 rounded-full animate-pulse"></div>
          </div>
          <div className="absolute bottom-32 left-20 animate-bounce" style={{ animationDelay: '2s', animationDuration: '3.5s' }}>
            <div className="w-5 h-5 bg-primary-500/25 rounded-full animate-pulse"></div>
          </div>
          <div className="absolute bottom-20 right-32 animate-bounce" style={{ animationDelay: '0.5s', animationDuration: '4.5s' }}>
            <div className="w-2 h-2 bg-primary-400/35 rounded-full animate-pulse"></div>
          </div>

          {/* Floating Bars (Music Visualization) */}
          <div className="absolute top-40 left-1/4 space-y-1">
            <div className="w-1 h-3 bg-primary-400/40 rounded-full animate-pulse" style={{ animationDelay: '0s' }}></div>
            <div className="w-1 h-5 bg-primary-300/50 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
            <div className="w-1 h-2 bg-primary-500/30 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
          </div>
          <div className="absolute top-60 right-1/3 space-y-1">
            <div className="w-1 h-4 bg-primary-300/40 rounded-full animate-pulse" style={{ animationDelay: '0.1s' }}></div>
            <div className="w-1 h-6 bg-primary-400/50 rounded-full animate-pulse" style={{ animationDelay: '0.3s' }}></div>
            <div className="w-1 h-3 bg-primary-500/35 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
          </div>

          {/* Wave Animation */}
          <div className="absolute bottom-40 left-1/3 w-20 h-20">
            <div className="absolute inset-0 border-2 border-primary-400/20 rounded-full animate-ping"></div>
            <div className="absolute inset-2 border-2 border-primary-300/30 rounded-full animate-ping" style={{ animationDelay: '0.5s' }}></div>
            <div className="absolute inset-4 border-2 border-primary-500/25 rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
          </div>

          {/* Floating Lines */}
          <div className="absolute top-1/2 left-10 w-16 h-px bg-gradient-to-r from-transparent via-primary-400/40 to-transparent animate-pulse"></div>
          <div className="absolute top-1/3 right-16 w-20 h-px bg-gradient-to-l from-transparent via-primary-300/50 to-transparent animate-pulse" style={{ animationDelay: '1s' }}></div>
          <div className="absolute bottom-1/3 left-1/4 w-12 h-px bg-gradient-to-r from-transparent via-primary-500/35 to-transparent animate-pulse" style={{ animationDelay: '0.5s' }}></div>

          {/* New Animated Circles - Top Left */}
          <div className="absolute top-16 left-16 w-24 h-24">
            <div className="absolute inset-0 border-2 border-primary-400/30 rounded-full animate-ping" style={{ animationDuration: '3s' }}></div>
            <div className="absolute inset-3 border-2 border-primary-300/40 rounded-full animate-ping" style={{ animationDuration: '3s', animationDelay: '0.5s' }}></div>
            <div className="absolute inset-6 border-2 border-primary-500/25 rounded-full animate-ping" style={{ animationDuration: '3s', animationDelay: '1s' }}></div>
          </div>

          {/* New Animated Circle - Top Right */}
          <div className="absolute top-24 right-24 w-20 h-20">
            <div className="absolute inset-0 bg-gradient-to-r from-primary-400/20 to-primary-300/30 rounded-full animate-pulse" style={{ animationDuration: '4s' }}></div>
            <div className="absolute inset-2 bg-gradient-to-r from-primary-300/25 to-primary-500/20 rounded-full animate-pulse" style={{ animationDuration: '4s', animationDelay: '1s' }}></div>
          </div>

          {/* New Animated Circle - Bottom Left */}
          <div className="absolute bottom-24 left-24 w-28 h-28">
            <div className="absolute inset-0 border-2 border-primary-500/20 rounded-full animate-ping" style={{ animationDuration: '2.5s' }}></div>
            <div className="absolute inset-4 border-2 border-primary-400/30 rounded-full animate-ping" style={{ animationDuration: '2.5s', animationDelay: '0.3s' }}></div>
            <div className="absolute inset-8 border-2 border-primary-300/25 rounded-full animate-ping" style={{ animationDuration: '2.5s', animationDelay: '0.6s' }}></div>
          </div>

          {/* New Animated Circle - Center Right */}
          <div className="absolute top-1/2 right-16 w-16 h-16">
            <div className="absolute inset-0 bg-gradient-to-br from-primary-400/25 via-primary-300/30 to-primary-500/20 rounded-full animate-pulse" style={{ animationDuration: '3.5s' }}></div>
            <div className="absolute inset-2 bg-gradient-to-br from-primary-300/20 via-primary-400/25 to-primary-300/15 rounded-full animate-pulse" style={{ animationDuration: '3.5s', animationDelay: '0.7s' }}></div>
          </div>

          {/* New Animated Circle - Center Left */}
          <div className="absolute top-1/3 left-8 w-12 h-12">
            <div className="absolute inset-0 border border-primary-400/40 rounded-full animate-ping" style={{ animationDuration: '4s' }}></div>
            <div className="absolute inset-2 border border-primary-300/35 rounded-full animate-ping" style={{ animationDuration: '4s', animationDelay: '0.8s' }}></div>
            <div className="absolute inset-4 border border-primary-500/30 rounded-full animate-ping" style={{ animationDuration: '4s', animationDelay: '1.6s' }}></div>
          </div>
        </div>
        
        <div className="max-w-sm w-full space-y-6 relative" style={{ zIndex: 2 }}>
          {/* Crystal/Glassmorphism Account Options Form */}
          <div 
            className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-8 shadow-2xl relative overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%)',
              boxShadow: '0 25px 50px rgba(0, 0, 0, 0.25), inset 0 1px 0 rgba(255, 255, 255, 0.1)'
            }}
          >
            {/* Form Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary-500/5 via-transparent to-primary-400/5 rounded-3xl animate-pulse"></div>
            
            <div className="text-center mb-8 relative">
              <div className="w-20 h-20 bg-primary-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <User className="h-10 w-10 text-primary-400" />
              </div>
              <h2 className="text-2xl font-bold text-white mb-2 font-playfair">
                Welcome back, {user.name}!
              </h2>
              <p className="text-sm text-gray-300">
                You're already signed in as {user.email}
              </p>
            </div>
            
            <div className="space-y-4 relative">
              <Button
                onClick={() => navigate('/dashboard')}
                variant="primary"
                size="lg"
                className="w-full bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white font-semibold py-3 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center gap-2 relative overflow-hidden"
              >
                {/* Button Shine Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 animate-pulse"></div>
                <span className="relative z-10 flex items-center gap-2">
                  Go to Dashboard
                  <ArrowRight className="h-5 w-5" />
                </span>
              </Button>
              
              <Button
                onClick={handleLogout}
                variant="secondary"
                size="lg"
                className="w-full bg-white/10 hover:bg-white/20 text-white font-semibold py-3 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg border border-white/20 flex items-center justify-center gap-2 relative overflow-hidden"
              >
                {/* Button Shine Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12 animate-pulse"></div>
                <span className="relative z-10 flex items-center gap-2">
                  <LogOut className="h-5 w-5" />
                  Switch Account
                </span>
              </Button>
            </div>
            
            <div className="text-center pt-4">
              <p className="text-xs text-gray-400">
                Or{' '}
                <Link to="/" className="text-primary-400 hover:text-primary-300 transition-colors">
                  return to home
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div 
      className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
      style={{
        backgroundImage: `url(${loginBackground2})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        backgroundAttachment: 'fixed'
      }}
    >
      {/* Dark overlay to dim the background */}
      <div 
        className="absolute inset-0 bg-black opacity-70"
        style={{ zIndex: 1 }}
      ></div>

      {/* Music Animation Background */}
      <MusicAnimationLogin />

      {/* Animated Background Elements */}
      <div className="absolute inset-0" style={{ zIndex: 1 }}>
        {/* Floating Music Notes */}
        <div className="absolute top-20 left-10 animate-bounce" style={{ animationDelay: '0s', animationDuration: '3s' }}>
          <div className="w-4 h-4 bg-primary-400/30 rounded-full animate-pulse"></div>
        </div>
        <div className="absolute top-32 right-20 animate-bounce" style={{ animationDelay: '1s', animationDuration: '4s' }}>
          <div className="w-3 h-3 bg-primary-300/40 rounded-full animate-pulse"></div>
        </div>
        <div className="absolute bottom-32 left-20 animate-bounce" style={{ animationDelay: '2s', animationDuration: '3.5s' }}>
          <div className="w-5 h-5 bg-primary-500/25 rounded-full animate-pulse"></div>
        </div>
        <div className="absolute bottom-20 right-32 animate-bounce" style={{ animationDelay: '0.5s', animationDuration: '4.5s' }}>
          <div className="w-2 h-2 bg-primary-400/35 rounded-full animate-pulse"></div>
        </div>

        {/* Floating Bars (Music Visualization) */}
        <div className="absolute top-40 left-1/4 space-y-1">
          <div className="w-1 h-3 bg-primary-400/40 rounded-full animate-pulse" style={{ animationDelay: '0s' }}></div>
          <div className="w-1 h-5 bg-primary-300/50 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
          <div className="w-1 h-2 bg-primary-500/30 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
        </div>
        <div className="absolute top-60 right-1/3 space-y-1">
          <div className="w-1 h-4 bg-primary-300/40 rounded-full animate-pulse" style={{ animationDelay: '0.1s' }}></div>
          <div className="w-1 h-6 bg-primary-400/50 rounded-full animate-pulse" style={{ animationDelay: '0.3s' }}></div>
          <div className="w-1 h-3 bg-primary-500/35 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
        </div>

        {/* Wave Animation */}
        <div className="absolute bottom-40 left-1/3 w-20 h-20">
          <div className="absolute inset-0 border-2 border-primary-400/20 rounded-full animate-ping"></div>
          <div className="absolute inset-2 border-2 border-primary-300/30 rounded-full animate-ping" style={{ animationDelay: '0.5s' }}></div>
          <div className="absolute inset-4 border-2 border-primary-500/25 rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
        </div>

        {/* Floating Lines */}
        <div className="absolute top-1/2 left-10 w-16 h-px bg-gradient-to-r from-transparent via-primary-400/40 to-transparent animate-pulse"></div>
        <div className="absolute top-1/3 right-16 w-20 h-px bg-gradient-to-l from-transparent via-primary-300/50 to-transparent animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-1/3 left-1/4 w-12 h-px bg-gradient-to-r from-transparent via-primary-500/35 to-transparent animate-pulse" style={{ animationDelay: '0.5s' }}></div>

        {/* New Animated Circles - Top Left */}
        <div className="absolute top-16 left-16 w-24 h-24">
          <div className="absolute inset-0 border-2 border-primary-400/30 rounded-full animate-ping" style={{ animationDuration: '3s' }}></div>
          <div className="absolute inset-3 border-2 border-primary-300/40 rounded-full animate-ping" style={{ animationDuration: '3s', animationDelay: '0.5s' }}></div>
          <div className="absolute inset-6 border-2 border-primary-500/25 rounded-full animate-ping" style={{ animationDuration: '3s', animationDelay: '1s' }}></div>
        </div>

        {/* New Animated Circle - Top Right */}
        <div className="absolute top-24 right-24 w-20 h-20">
          <div className="absolute inset-0 bg-gradient-to-r from-primary-400/20 to-primary-300/30 rounded-full animate-pulse" style={{ animationDuration: '4s' }}></div>
          <div className="absolute inset-2 bg-gradient-to-r from-primary-300/25 to-primary-500/20 rounded-full animate-pulse" style={{ animationDuration: '4s', animationDelay: '1s' }}></div>
        </div>

        {/* New Animated Circle - Bottom Left */}
        <div className="absolute bottom-24 left-24 w-28 h-28">
          <div className="absolute inset-0 border-2 border-primary-500/20 rounded-full animate-ping" style={{ animationDuration: '2.5s' }}></div>
          <div className="absolute inset-4 border-2 border-primary-400/30 rounded-full animate-ping" style={{ animationDuration: '2.5s', animationDelay: '0.3s' }}></div>
          <div className="absolute inset-8 border-2 border-primary-300/25 rounded-full animate-ping" style={{ animationDuration: '2.5s', animationDelay: '0.6s' }}></div>
        </div>

        {/* New Animated Circle - Center Right */}
        <div className="absolute top-1/2 right-16 w-16 h-16">
          <div className="absolute inset-0 bg-gradient-to-br from-primary-400/25 via-primary-300/30 to-primary-500/20 rounded-full animate-pulse" style={{ animationDuration: '3.5s' }}></div>
          <div className="absolute inset-2 bg-gradient-to-br from-primary-300/20 via-primary-400/25 to-primary-300/15 rounded-full animate-pulse" style={{ animationDuration: '3.5s', animationDelay: '0.7s' }}></div>
        </div>

        {/* New Animated Circle - Center Left */}
        <div className="absolute top-1/3 left-8 w-12 h-12">
          <div className="absolute inset-0 border border-primary-400/40 rounded-full animate-ping" style={{ animationDuration: '4s' }}></div>
          <div className="absolute inset-2 border border-primary-300/35 rounded-full animate-ping" style={{ animationDuration: '4s', animationDelay: '0.8s' }}></div>
          <div className="absolute inset-4 border border-primary-500/30 rounded-full animate-ping" style={{ animationDuration: '4s', animationDelay: '1.6s' }}></div>
        </div>
      </div>
      
      <div className="max-w-sm w-full space-y-6 relative" style={{ zIndex: 2 }}>
        {/* Crystal/Glassmorphism Login Form */}
        <div 
          className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-8 shadow-2xl relative overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%)',
            boxShadow: '0 25px 50px rgba(0, 0, 0, 0.25), inset 0 1px 0 rgba(255, 255, 255, 0.1)'
          }}
        >
          {/* Form Glow Effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-primary-500/5 via-transparent to-primary-400/5 rounded-3xl animate-pulse"></div>
          
          <div className="text-center mb-8 relative">
            <h2 className="text-2xl font-bold text-white mb-2 font-playfair">
              Sign in to your account
            </h2>
            <p className="text-sm text-gray-300">
              Or{' '}
              <Link to="/" className="text-primary-400 hover:text-primary-300 transition-colors">
                return to home
              </Link>
            </p>
          </div>
          
          <form className="space-y-5 relative" onSubmit={handleSubmit}>
            {errors.general && (
              <div className="backdrop-blur-sm bg-red-500/20 border border-red-400/30 text-red-200 px-4 py-3 rounded-xl text-sm">
                {errors.general}
              </div>
            )}
            
            <div className="space-y-4">
              <Input
                label="Email Address"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                error={errors.email}
                placeholder="Enter your email"
                required
              />
              
              <div className="relative">
                <Input
                  label="Password"
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  error={errors.password}
                  placeholder="Enter your password"
                  required
                />
                <button
                  type="button"
                  className="absolute right-3 top-8 text-gray-400 hover:text-white transition-colors"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            <div className="pt-2">
              <Button
                type="submit"
                variant="primary"
                size="lg"
                className="w-full bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white font-semibold py-3 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg relative overflow-hidden"
                disabled={isLoading}
              >
                {/* Button Shine Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 animate-pulse"></div>
                <span className="relative z-10">{isLoading ? 'Signing in...' : 'Sign in'}</span>
              </Button>
            </div>
            
            <div className="text-center pt-4">
              <p className="text-xs text-gray-400 mb-3">
                {/* Demo accounts: */}
              </p>
              {/* <div className="space-y-1 text-xs text-gray-500 bg-black/20 rounded-lg p-3 backdrop-blur-sm">
                <p>User: user@example.com / password</p>
                <p>Manager: manager@example.com / password</p>
                <p>Admin: admin@example.com / password</p>
              </div> */}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
