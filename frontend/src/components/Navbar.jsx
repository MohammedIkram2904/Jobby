import { SignedIn, SignedOut, UserButton, useUser } from '@clerk/clerk-react';
import { Link, useLocation } from 'react-router-dom';
import { useState } from 'react';
import { Menu, X, Wrench, Search, LayoutDashboard, User } from 'lucide-react';
import { Button } from './ui/button';

export default function Navbar() {
    const [mobileOpen, setMobileOpen] = useState(false);
    const location = useLocation();
    const { user } = useUser();

    const isActive = (path) => location.pathname === path;

    return (
        <header className="sticky top-0 z-50 w-full border-b glass">
            <div className="max-w-7xl mx-auto flex h-16 items-center px-4 md:px-6 justify-between">
                {/* Logo */}
                <Link to="/" className="flex items-center gap-2 group">
                    <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-md group-hover:shadow-lg transition-smooth">
                        <Wrench className="w-5 h-5 text-white" />
                    </div>
                    <span className="font-bold text-xl tracking-tight">
                        <span className="gradient-text">Jobby</span>
                    </span>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-1">
                    <Link
                        to="/browse"
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-smooth ${isActive('/browse')
                                ? 'bg-primary/10 text-primary'
                                : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                            }`}
                    >
                        <Search className="w-4 h-4" />
                        Browse
                    </Link>

                    <SignedIn>
                        <Link
                            to="/dashboard"
                            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-smooth ${isActive('/dashboard')
                                    ? 'bg-primary/10 text-primary'
                                    : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                                }`}
                        >
                            <LayoutDashboard className="w-4 h-4" />
                            Dashboard
                        </Link>
                        <Link
                            to="/dashboard/pro"
                            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-smooth ${isActive('/dashboard/pro')
                                    ? 'bg-primary/10 text-primary'
                                    : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                                }`}
                        >
                            <Wrench className="w-4 h-4" />
                            Pro Panel
                        </Link>
                    </SignedIn>
                </nav>

                {/* Right side */}
                <div className="flex items-center gap-3">
                    <SignedOut>
                        <Link to="/sign-in">
                            <Button variant="ghost" size="sm" className="hidden md:inline-flex">
                                Sign In
                            </Button>
                        </Link>
                        <Link to="/sign-up">
                            <Button size="sm" className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white shadow-md hover:shadow-lg transition-smooth">
                                Get Started
                            </Button>
                        </Link>
                    </SignedOut>

                    <SignedIn>
                        <div className="flex items-center gap-3">
                            <span className="hidden md:block text-sm text-muted-foreground">
                                Hi, <span className="font-medium text-foreground">{user?.firstName || 'there'}</span>
                            </span>
                            <UserButton
                                afterSignOutUrl="/"
                                appearance={{
                                    elements: {
                                        avatarBox: 'w-9 h-9 ring-2 ring-primary/20'
                                    }
                                }}
                            />
                        </div>
                    </SignedIn>

                    {/* Mobile toggle */}
                    <button
                        className="md:hidden p-2 rounded-lg hover:bg-muted transition-smooth"
                        onClick={() => setMobileOpen(!mobileOpen)}
                    >
                        {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                    </button>
                </div>
            </div>

            {/* Mobile menu */}
            {mobileOpen && (
                <div className="md:hidden border-t bg-background/95 backdrop-blur-lg">
                    <nav className="flex flex-col p-4 gap-1">
                        <Link
                            to="/browse"
                            onClick={() => setMobileOpen(false)}
                            className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium hover:bg-muted transition-smooth"
                        >
                            <Search className="w-4 h-4" /> Browse Professionals
                        </Link>
                        <SignedIn>
                            <Link
                                to="/dashboard"
                                onClick={() => setMobileOpen(false)}
                                className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium hover:bg-muted transition-smooth"
                            >
                                <LayoutDashboard className="w-4 h-4" /> Client Dashboard
                            </Link>
                            <Link
                                to="/dashboard/pro"
                                onClick={() => setMobileOpen(false)}
                                className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium hover:bg-muted transition-smooth"
                            >
                                <Wrench className="w-4 h-4" /> Pro Dashboard
                            </Link>
                        </SignedIn>
                        <SignedOut>
                            <Link
                                to="/sign-in"
                                onClick={() => setMobileOpen(false)}
                                className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium hover:bg-muted transition-smooth"
                            >
                                <User className="w-4 h-4" /> Sign In
                            </Link>
                        </SignedOut>
                    </nav>
                </div>
            )}
        </header>
    );
}
