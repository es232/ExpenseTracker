import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { Wallet, LogOut, LayoutDashboard } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav className="glass-panel mx-4 mt-4 px-6 py-4 rounded-2xl flex justify-between items-center z-50 relative">
      <Link to="/" className="flex items-center gap-3 group">
        <div className="w-10 h-10 bg-gradient-to-tr from-primary to-accent rounded-xl flex items-center justify-center shadow-lg shadow-primary/30 transition-transform group-hover:scale-110">
          <Wallet size={24} className="text-white" />
        </div>
        <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70">
          WealthTrack
        </span>
      </Link>

      {user && (
        <div className="flex items-center gap-6">
          <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-slate-800/50 rounded-xl border border-white/5">
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-accent to-primary flex items-center justify-center text-sm font-bold text-white shadow-inner">
              {user.username.charAt(0).toUpperCase()}
            </div>
            <span className="text-sm font-medium text-textMain">{user.username}</span>
          </div>
          
          <button 
            onClick={logout}
            className="flex items-center gap-2 text-textMuted hover:text-danger transition-colors px-3 py-2 rounded-lg hover:bg-danger/10"
          >
            <LogOut size={18} />
            <span className="text-sm font-medium hidden sm:block">Logout</span>
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
