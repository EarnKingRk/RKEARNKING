import React, { useState, useContext } from 'react';
import { AppContext } from '../../context/AppContext.ts';
import Button from '../common/Button.tsx';
import InputField from '../common/InputField.tsx';
import { signUp, signIn } from '../../services/authService.ts';
import { Mail, Lock, User as UserIcon, Phone, Gift, ArrowLeft } from 'lucide-react';

type AuthMode = 'login' | 'signup' | 'forgotPassword';

const AuthScreen: React.FC = () => {
  const [authMode, setAuthMode] = useState<AuthMode>('login');
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState<{ text: string; type: 'error' | 'success' } | null>(null);
  const context = useContext(AppContext);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [referCode, setReferCode] = useState('');
  
  const switchMode = (mode: AuthMode) => {
    setAuthMode(mode);
    setMessage(null);
    setPassword('');
  };

  const handlePasswordReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage(null);
    if (!email) {
      setMessage({ text: 'Please enter your email address.', type: 'error' });
      setIsLoading(false);
      return;
    }
    // Simulate API call for password reset
    setTimeout(() => {
      setIsLoading(false);
      setMessage({ text: 'Password reset link sent! Please check your inbox.', type: 'success' });
      setTimeout(() => switchMode('login'), 3000);
    }, 1500);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage(null);

    // Prevent empty fields
    if (!email || !password || (authMode === 'signup' && (!name || !phone))) {
        setMessage({ text: 'Please fill in all required fields.', type: 'error' });
        setIsLoading(false);
        return;
    }

    try {
      if (authMode === 'login') {
        const user = await signIn(email, password);
        context?.setUser(user);
        context?.showWelcomeMessage(user.name.split(' ')[0]);
      } else { // signup
        const newUser = await signUp({ name, email, phone, password, referredBy: referCode });
        context?.setUser(newUser);
        context?.showWelcomeMessage(newUser.name.split(' ')[0]);
      }
    } catch (err) {
        const errorMessage = err instanceof Error ? err.message : "An unknown error occurred.";
        setMessage({ text: `❌ ${errorMessage}`, type: 'error' });
    } finally {
      setIsLoading(false);
    }
  };
  
  if (authMode === 'forgotPassword') {
    return (
       <div className="min-h-screen flex items-center justify-center p-4 bg-white">
        <div className="w-full max-w-md space-y-8">
            <div>
              <h1 className="text-4xl font-extrabold text-center text-slate-900">Reset Password</h1>
              <p className="mt-2 text-center text-slate-600">Enter your email to receive a reset link.</p>
            </div>
            <form className="mt-8 space-y-6" onSubmit={handlePasswordReset}>
              <InputField label="Email Address" type="email" placeholder="you@example.com" Icon={Mail} value={email} onChange={e => setEmail(e.target.value)} required />
              {message && <p className={`text-sm text-center ${message.type === 'error' ? 'text-red-500' : 'text-green-600'}`}>{message.text}</p>}
              <div>
                <Button type="submit" isLoading={isLoading}>Send Reset Link</Button>
              </div>
            </form>
            <div className="text-center">
              <button onClick={() => switchMode('login')} className="font-medium text-blue-600 hover:text-blue-500 flex items-center justify-center w-full">
                <ArrowLeft size={16} className="mr-1"/> Back to Sign In
              </button>
            </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-white">
      <div className="w-full max-w-md space-y-8">
        <div>
          <h1 className="text-4xl font-extrabold text-center text-slate-900">
            {authMode === 'login' ? 'Welcome Back' : 'Create Account'}
          </h1>
          <p className="mt-2 text-center text-slate-600">
            {authMode === 'login' ? "Sign in to continue your journey" : "Join us and start earning today"}
          </p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          {authMode === 'signup' && (
            <>
              <InputField label="Name" type="text" placeholder="John Doe" Icon={UserIcon} value={name} onChange={e => setName(e.target.value)} required />
              <InputField label="Mobile Number" type="tel" placeholder="123-456-7890" Icon={Phone} value={phone} onChange={e => setPhone(e.target.value)} required />
            </>
          )}
          <InputField label="Email Address" type="email" placeholder="you@example.com" Icon={Mail} value={email} onChange={e => setEmail(e.target.value)} required />
          <InputField label="Password" type="password" placeholder="Min. 6 characters" Icon={Lock} value={password} onChange={e => setPassword(e.target.value)} required />
          {authMode === 'signup' && (
            <InputField label="Refer Code (Optional)" type="text" placeholder="FRIENDCODE123" Icon={Gift} value={referCode} onChange={e => setReferCode(e.target.value)} />
          )}
          
          {authMode === 'login' && (
            <div className="text-right text-sm">
                <button type="button" onClick={() => switchMode('forgotPassword')} className="font-medium text-blue-600 hover:text-blue-500">
                    Forgot Password?
                </button>
            </div>
          )}

          {message && <p className={`text-sm font-semibold text-center ${message.type === 'error' ? 'text-red-600' : 'text-green-600'}`}>{message.text}</p>}
          
          <div>
            <Button type="submit" isLoading={isLoading}>
              {authMode === 'login' ? 'Sign In' : 'Sign Up'}
            </Button>
          </div>
        </form>
        <div className="text-center">
          <button onClick={() => switchMode(authMode === 'login' ? 'signup' : 'login')} className="font-medium text-blue-600 hover:text-blue-500">
            {authMode === 'login' ? "Don't have an account? Sign Up" : 'Already have an account? Sign In'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AuthScreen;