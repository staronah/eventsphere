
import React from 'react';

interface SignUpProps {
  onSignUp: () => void;
  onLogin: () => void;
  onBack: () => void;
}

const SignUp: React.FC<SignUpProps> = ({ onSignUp, onLogin, onBack }) => {
  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-slate-50">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1920&q=80" 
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

        <div className="text-center mb-8 mt-6">
          <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center text-white font-black text-3xl shadow-lg shadow-indigo-200 mx-auto mb-6">E</div>
          <h2 className="text-3xl font-black text-slate-900 mb-2">Join EventSphere</h2>
          <p className="text-slate-500 font-medium">Create an account to start hosting or booking</p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Full Name</label>
            <input 
              type="text" 
              placeholder="John Doe"
              className="w-full px-5 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-indigo-400 transition-all outline-none font-bold"
            />
          </div>
          <div>
            <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Email Address</label>
            <input 
              type="email" 
              placeholder="john@example.com"
              className="w-full px-5 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-indigo-400 transition-all outline-none font-bold"
            />
          </div>
          <div>
            <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Create Password</label>
            <input 
              type="password" 
              placeholder="••••••••"
              className="w-full px-5 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-indigo-400 transition-all outline-none font-bold"
            />
          </div>
          
          <p className="text-[10px] text-slate-400 font-bold text-center px-4 leading-relaxed">
            By signing up, you agree to our <span className="text-indigo-600">Terms of Service</span> and <span className="text-indigo-600">Privacy Policy</span>.
          </p>

          <button 
            onClick={onSignUp}
            className="w-full bg-indigo-600 text-white py-5 rounded-2xl font-black text-lg hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 active:scale-[0.98] mt-4"
          >
            Create Account
          </button>
        </div>

        <p className="text-center mt-10 text-slate-500 font-bold">
          Already have an account? <button onClick={onLogin} className="text-indigo-600 hover:underline">Log In</button>
        </p>
      </div>
    </div>
  );
};

export default SignUp;