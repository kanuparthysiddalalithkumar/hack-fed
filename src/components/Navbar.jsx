import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Button } from './ui/Button';

export default function Navbar() {
    const { user, logout } = useAuth();

    return (
        <nav className="border-b bg-white shadow-sm sticky top-0 z-50">
            <div className="container mx-auto flex h-16 items-center justify-between px-4">
                <Link to="/" className="text-2xl font-bold text-primary tracking-tight">
                    HopeConnect
                </Link>
                <div className="flex items-center gap-4">
                    <Link to="/leaderboard">
                        <Button variant="ghost" size="sm">🏆 Leaderboard</Button>
                    </Link>
                    {user ? (
                        <>
                            <span className="hidden md:inline-block text-sm font-medium text-gray-600">
                                {user.name} ({user.role})
                            </span>
                            <Button variant="outline" size="sm" onClick={logout}>
                                Logout
                            </Button>
                        </>
                    ) : (
                        <>
                            <Link to="/login">
                                <Button variant="ghost" size="sm">Login</Button>
                            </Link>
                            <Link to="/register">
                                <Button size="sm">Get Started</Button>
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
}
