import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowLeft, ShieldCheck } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { loginWithGoogle, user } = useAuth();
  const navigate = useNavigate();

  React.useEffect(() => {
    if (user) {
      navigate('/dashboard');
    }
  }, [user, navigate]);

  const handleLogin = async () => {
    try {
      await loginWithGoogle();
      navigate('/dashboard');
    } catch (error) {
      console.error("Login failed", error);
    }
  };

  return (
    <div className="min-h-screen bg-[#080807] text-white flex flex-col font-sans selection:bg-neon selection:text-black">
      <div className="flex-1 flex flex-col items-center justify-center p-8 relative overflow-hidden">
        {/* Background Accents */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon/10 blur-[150px] -z-10 animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon/5 blur-[120px] -z-10" />

        <Link 
          to="/"
          className="absolute top-12 left-12 flex items-center gap-3 text-white/40 hover:text-white transition-colors group"
        >
          <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
          <span className="text-[10px] font-bold uppercase tracking-[0.3em]">Back to Home</span>
        </Link>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-lg glass-dark border border-white/5 rounded-[2rem] p-12 md:p-20 space-y-12 text-center"
        >
          <div className="space-y-6">
            <div className="w-20 h-20 bg-neon rounded-2xl flex items-center justify-center text-black mx-auto shadow-2xl shadow-neon/30">
              <Sparkles size={40} />
            </div>
            <div>
              <h2 className="text-4xl md:text-5xl font-semibold tracking-tight uppercase">Auraly</h2>
              <p className="text-white/45 text-[10px] font-semibold uppercase tracking-[0.34em] mt-3">Access your private wardrobe</p>
            </div>
          </div>

          <div className="space-y-6">
            <button 
              onClick={handleLogin}
              className="w-full bg-white text-black py-6 rounded-xl font-semibold text-xs uppercase tracking-[0.3em] hover:bg-neon hover:scale-[1.02] transition-all flex items-center justify-center gap-4 group"
            >
              Sign In with <span className="group-hover:translate-x-1 transition-transform">Google</span>
            </button>
              <p className="text-[10px] text-white/35 uppercase tracking-widest leading-loose max-w-[280px] mx-auto">
              Sign in to keep your wardrobe, looks, and personal styling notes together.
            </p>
          </div>

          <div className="pt-12 border-t border-white/5 flex items-center justify-center gap-4 text-white/25 uppercase font-black text-[8px] tracking-[0.5em]">
             <ShieldCheck size={14} />
             <span>GDPR Compliant & Encrypted</span>
          </div>
        </motion.div>
      </div>

      <footer className="p-12 text-center opacity-10 uppercase font-black text-[10px] tracking-[0.8em]">
         Auraly Studio 2026
      </footer>
    </div>
  );
}
