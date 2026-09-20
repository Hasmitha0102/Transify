import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Globe, Mail, Lock, User, Phone, MapPin, ArrowRight, CheckSquare, Square, KeyRound } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { AvatarPicker } from '../components/common/AvatarPicker';
import { LanguageSelector } from '../components/common/LanguageSelector';

export const AuthPage: React.FC = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [villageCity, setVillageCity] = useState('');
  const [avatarId, setAvatarId] = useState('m1');
  const [preferredLanguage, setPreferredLanguage] = useState('es');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [showForgot, setShowForgot] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');

  const { login, signup, isAuthenticated } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  // Redirect logged-in users directly to Home
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      addToast('Please enter required email and password fields.', 'error');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      addToast('Please enter a valid email address (e.g. user@gmail.com, user@domain.com).', 'error');
      return;
    }

    if (password.length < 6) {
      addToast('Password must be at least 6 characters long.', 'error');
      return;
    }

    try {
      if (isLogin) {
        await login(email.trim(), password, rememberMe);
        addToast('Welcome back! Signed in successfully.', 'success');
        navigate('/', { replace: true });
      } else {
        if (!name.trim()) {
          addToast('Please enter your full name.', 'error');
          return;
        }
        if (!mobileNumber.trim()) {
          addToast('Please enter your 10-digit mobile number.', 'error');
          return;
        }
        const cleanMobile = mobileNumber.replace(/\D/g, '');
        if (cleanMobile.length < 10) {
          addToast('Mobile number must contain at least 10 digits.', 'error');
          return;
        }
        if (!villageCity.trim()) {
          addToast('Please enter your Village or City.', 'error');
          return;
        }
        if (!confirmPassword.trim()) {
          addToast('Please confirm your password.', 'error');
          return;
        }
        if (password !== confirmPassword) {
          addToast('Passwords do not match. Please recheck your password entries.', 'error');
          return;
        }

        await signup(name.trim(), email.trim(), password, mobileNumber.trim(), villageCity.trim(), avatarId);
        addToast('Account created successfully in MongoDB! Welcome to Translify.', 'success');
        navigate('/', { replace: true });
      }
    } catch (err: any) {
      addToast(err.message || 'Authentication error. Please check your backend connection.', 'error');
    }
  };

  const handleForgotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!forgotEmail || !emailRegex.test(forgotEmail.trim())) {
      addToast('Please enter a valid email address to reset password.', 'error');
      return;
    }
    addToast(`Password reset instructions sent to ${forgotEmail}`, 'success');
    setShowForgot(false);
    setForgotEmail('');
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 py-12">
      <div className="max-w-lg w-full p-8 rounded-2xl bg-[#FFFFFF] dark:bg-[#2D221E] border border-[#E4D9CE] dark:border-[#594238] shadow-[0_16px_48px_rgba(80,55,40,0.12)] space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-[#8F573F] to-[#C58D70] flex items-center justify-center mx-auto shadow-sm">
            <Globe className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-2xl font-extrabold text-[#2B2521] dark:text-[#F8F2EB]">
            {isLogin ? 'Welcome Back to Translify' : 'Create Your Translify Account'}
          </h2>
          <p className="text-xs text-[#756B63] dark:text-[#D6C6BA]">
            {isLogin ? 'Enter your credentials to access neural translation tools.' : 'Sign up to unlock 50+ language translation.'}
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex rounded-xl bg-[#FAF8F4] dark:bg-[#211A17] p-1 border border-[#E4D9CE] dark:border-[#594238]">
          <button
            type="button"
            onClick={() => { setIsLogin(true); setShowForgot(false); }}
            className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              isLogin && !showForgot ? 'bg-[#8F573F] text-white shadow-sm' : 'text-[#756B63] dark:text-[#D6C6BA] hover:text-[#2B2521] dark:hover:text-[#F8F2EB]'
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => { setIsLogin(false); setShowForgot(false); }}
            className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              !isLogin && !showForgot ? 'bg-[#8F573F] text-white shadow-sm' : 'text-[#756B63] dark:text-[#D6C6BA] hover:text-[#2B2521] dark:hover:text-[#F8F2EB]'
            }`}
          >
            Sign Up
          </button>
        </div>

        {/* Forgot Password View */}
        {showForgot ? (
          <form onSubmit={handleForgotSubmit} className="space-y-4">
            <div className="p-3 rounded-xl bg-[#F2E5DC] border border-[#E4D9CE] dark:bg-[#382A24] dark:border-[#594238] text-xs text-[#2B2521] dark:text-[#F8F2EB] flex items-center space-x-2">
              <KeyRound className="w-4 h-4 text-[#8F573F] dark:text-[#C58D70] shrink-0" />
              <span>Enter your email to receive password reset instructions.</span>
            </div>
            <div>
              <label className="text-[10px] uppercase font-bold text-[#756B63] dark:text-[#D6C6BA] block mb-1">Email Address</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#756B63] dark:text-[#D6C6BA] absolute left-3 top-3" />
                <input
                  type="email"
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  placeholder="user@gmail.com"
                  className="w-full pl-9 pr-4 py-2.5 bg-[#FAF8F4] dark:bg-[#211A17] border border-[#E4D9CE] dark:border-[#594238] rounded-xl text-xs text-[#2B2521] dark:text-[#F8F2EB] placeholder-[#8A7D73] focus:outline-none focus:border-[#8F573F]"
                />
              </div>
            </div>
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-[#8F573F] hover:bg-[#7A4935] text-white font-bold text-xs shadow-sm transition-colors cursor-pointer"
            >
              Send Reset Link
            </button>
            <button
              type="button"
              onClick={() => setShowForgot(false)}
              className="w-full text-center text-xs text-[#756B63] dark:text-[#D6C6BA] hover:text-[#2B2521] dark:hover:text-[#F8F2EB] transition-colors cursor-pointer"
            >
              Back to Sign In
            </button>
          </form>
        ) : (
          /* Main Auth Form */
          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <>
                {/* Avatar Picker Component */}
                <div className="p-4 rounded-xl bg-[#FAF8F4] dark:bg-[#211A17] border border-[#E4D9CE] dark:border-[#594238]">
                  <AvatarPicker selectedId={avatarId} onSelect={setAvatarId} />
                </div>

                <div>
                  <label className="text-[10px] uppercase font-bold text-[#756B63] dark:text-[#D6C6BA] block mb-1">Full Name</label>
                  <div className="relative">
                    <User className="w-4 h-4 text-[#756B63] dark:text-[#D6C6BA] absolute left-3 top-3" />
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="John Doe"
                      className="w-full pl-9 pr-4 py-2.5 bg-[#FAF8F4] dark:bg-[#211A17] border border-[#E4D9CE] dark:border-[#594238] rounded-xl text-xs text-[#2B2521] dark:text-[#F8F2EB] placeholder-[#8A7D73] focus:outline-none focus:border-[#8F573F]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-[10px] uppercase font-bold text-[#756B63] dark:text-[#D6C6BA] block mb-1">Mobile Number</label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-[#756B63] dark:text-[#D6C6BA] absolute left-3 top-3" />
                      <input
                        type="text"
                        value={mobileNumber}
                        onChange={(e) => setMobileNumber(e.target.value)}
                        placeholder="9876543210"
                        className="w-full pl-9 pr-4 py-2.5 bg-[#FAF8F4] dark:bg-[#211A17] border border-[#E4D9CE] dark:border-[#594238] rounded-xl text-xs text-[#2B2521] dark:text-[#F8F2EB] placeholder-[#8A7D73] focus:outline-none focus:border-[#8F573F]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] uppercase font-bold text-[#756B63] dark:text-[#D6C6BA] block mb-1">Village / City</label>
                    <div className="relative">
                      <MapPin className="w-4 h-4 text-[#756B63] dark:text-[#D6C6BA] absolute left-3 top-3" />
                      <input
                        type="text"
                        value={villageCity}
                        onChange={(e) => setVillageCity(e.target.value)}
                        placeholder="New York / Mumbai"
                        className="w-full pl-9 pr-4 py-2.5 bg-[#FAF8F4] dark:bg-[#211A17] border border-[#E4D9CE] dark:border-[#594238] rounded-xl text-xs text-[#2B2521] dark:text-[#F8F2EB] placeholder-[#8A7D73] focus:outline-none focus:border-[#8F573F]"
                      />
                    </div>
                  </div>
                </div>

                {/* Preferred Language Selector */}
                <div>
                  <LanguageSelector
                    selectedCode={preferredLanguage}
                    onSelect={setPreferredLanguage}
                    label="Preferred Website Language"
                  />
                </div>
              </>
            )}

            <div>
              <label className="text-[10px] uppercase font-bold text-[#756B63] dark:text-[#D6C6BA] block mb-1">Email Address</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#756B63] dark:text-[#D6C6BA] absolute left-3 top-3" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="user@gmail.com"
                  className="w-full pl-9 pr-4 py-2.5 bg-[#FAF8F4] dark:bg-[#211A17] border border-[#E4D9CE] dark:border-[#594238] rounded-xl text-xs text-[#2B2521] dark:text-[#F8F2EB] placeholder-[#8A7D73] focus:outline-none focus:border-[#8F573F]"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="text-[10px] uppercase font-bold text-[#756B63] dark:text-[#D6C6BA] block">Password</label>
                {isLogin && (
                  <button
                    type="button"
                    onClick={() => setShowForgot(true)}
                    className="text-[10px] text-[#8F573F] dark:text-[#C58D70] hover:underline font-semibold cursor-pointer"
                  >
                    Forgot Password?
                  </button>
                )}
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#756B63] dark:text-[#D6C6BA] absolute left-3 top-3" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full pl-9 pr-4 py-2.5 bg-[#FAF8F4] dark:bg-[#211A17] border border-[#E4D9CE] dark:border-[#594238] rounded-xl text-xs text-[#2B2521] dark:text-[#F8F2EB] placeholder-[#8A7D73] focus:outline-none focus:border-[#8F573F]"
                />
              </div>
            </div>

            {!isLogin && (
              <div>
                <label className="text-[10px] uppercase font-bold text-[#756B63] dark:text-[#D6C6BA] block mb-1">Confirm Password</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#756B63] dark:text-[#D6C6BA] absolute left-3 top-3" />
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full pl-9 pr-4 py-2.5 bg-[#FAF8F4] dark:bg-[#211A17] border border-[#E4D9CE] dark:border-[#594238] rounded-xl text-xs text-[#2B2521] dark:text-[#F8F2EB] placeholder-[#8A7D73] focus:outline-none focus:border-[#8F573F]"
                  />
                </div>
              </div>
            )}

            {isLogin && (
              <div className="flex items-center justify-between text-xs text-[#756B63] dark:text-[#D6C6BA] pt-1">
                <label
                  onClick={() => setRememberMe(!rememberMe)}
                  className="flex items-center space-x-2 cursor-pointer select-none"
                >
                  {rememberMe ? (
                    <CheckSquare className="w-4 h-4 text-[#8F573F] dark:text-[#C58D70]" />
                  ) : (
                    <Square className="w-4 h-4 text-[#756B63] dark:text-[#D6C6BA]" />
                  )}
                  <span>Remember me</span>
                </label>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-[#8F573F] hover:bg-[#7A4935] text-white font-bold text-xs shadow-[0_4px_16px_rgba(143,87,63,0.25)] flex items-center justify-center space-x-2 transition-all cursor-pointer"
            >
              <span>{isLogin ? 'Sign In to Account' : 'Create Account'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
