
import React from 'react';

interface LoginProps {
  onLogin: () => void;
  onSignUp: () => void;
  onBack: () => void;
}

const Login: React.FC<LoginProps> = ({ onLogin, onSignUp, onBack }) => {
  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-slate-50">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1920&q=80" 
          alt="Background" 
          className="w-full h-full object-cover blur-sm opacity-20"
        />
      </div>
      
      <div className="relative z-10 w-full max-w-md p-6 md:p-10 bg-white md:rounded-3xl md:shadow-2xl md:border md:border-slate-100 min-h-screen md:min-h-0 flex flex-col justify-center">
        <button onClick={onBack} className="absolute top-8 left-6 md:top-10 text-slate-400 hover:text-indigo-600 transition-colors">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
        </button>

        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center text-white font-black text-3xl shadow-lg shadow-indigo-200 mx-auto mb-6">E</div>
          <h2 className="text-3xl font-black text-slate-900 mb-2">Welcome Back</h2>
          <p className="text-slate-500 font-medium">Log in to manage your events and bookings</p>
        </div>

        <div className="space-y-5">
          <div>
            <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Email Address</label>
            <input 
              type="email" 
              placeholder="alex@example.com"
              className="w-full px-5 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-indigo-400 transition-all outline-none font-bold"
            />
          </div>
          <div>
            <div className="flex justify-between mb-2">
              <label className="block text-xs font-black text-slate-400 uppercase tracking-widest">Password</label>
              <button className="text-[10px] font-black text-indigo-600 uppercase tracking-widest hover:underline">Forgot?</button>
            </div>
            <input 
              type="password" 
              placeholder="••••••••"
              className="w-full px-5 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-indigo-400 transition-all outline-none font-bold"
            />
          </div>
          
          <div className="flex items-center gap-3">
            <input type="checkbox" id="remember" className="w-5 h-5 rounded-md border-2 border-slate-200 text-indigo-600 focus:ring-indigo-500" />
            <label htmlFor="remember" className="text-sm font-bold text-slate-600">Remember me</label>
          </div>

          <button 
            onClick={onLogin}
            className="w-full bg-indigo-600 text-white py-5 rounded-2xl font-black text-lg hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 active:scale-[0.98] mt-4"
          >
            Log In
          </button>

          <div className="relative py-4">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-100"></div></div>
            <div className="relative flex justify-center text-xs uppercase font-black text-slate-300 bg-white px-4 tracking-widest">Or continue with</div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center gap-3 px-4 py-4 border-2 border-slate-100 rounded-2xl hover:bg-slate-50 transition-all font-bold text-slate-600">
              <img src="https://www.svgrepo.com/show/355037/google.svg" className="w-5 h-5" alt="Google" />
              <span>Google</span>
            </button>
            <button className="flex items-center justify-center gap-3 px-4 py-4 border-2 border-slate-100 rounded-2xl hover:bg-slate-50 transition-all font-bold text-slate-600">
              <img src="https://www.svgrepo.com/show/448204/apple.svg" className="w-5 h-5" alt="Apple" />
              <span>Apple</span>
            </button>
          </div>
        </div>

        <p className="text-center mt-10 text-slate-500 font-bold">
          Don't have an account? <button onClick={onSignUp} className="text-indigo-600 hover:underline">Sign Up</button>
        </p>
      </div>
    </div>
  );
};

export default Login;
