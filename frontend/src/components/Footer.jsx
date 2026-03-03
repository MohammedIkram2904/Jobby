import { Link } from 'react-router-dom';
import { Wrench, Github, Twitter, Mail } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="border-t bg-muted/30">
            <div className="max-w-7xl mx-auto px-4 md:px-6 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Brand */}
                    <div className="md:col-span-1">
                        <Link to="/" className="flex items-center gap-2 mb-4">
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                                <Wrench className="w-4 h-4 text-white" />
                            </div>
                            <span className="font-bold text-lg gradient-text">Jobby</span>
                        </Link>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                            The modern marketplace for hiring skilled professionals. Fast, reliable, and transparent.
                        </p>
                    </div>

                    {/* Links */}
                    <div>
                        <h4 className="font-semibold text-sm mb-4">Platform</h4>
                        <ul className="space-y-3">
                            <li><Link to="/browse" className="text-sm text-muted-foreground hover:text-foreground transition-smooth">Browse Professionals</Link></li>
                            <li><Link to="/sign-up" className="text-sm text-muted-foreground hover:text-foreground transition-smooth">Become a Pro</Link></li>
                            <li><Link to="/" className="text-sm text-muted-foreground hover:text-foreground transition-smooth">How It Works</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold text-sm mb-4">Company</h4>
                        <ul className="space-y-3">
                            <li><Link to="/" className="text-sm text-muted-foreground hover:text-foreground transition-smooth">About Us</Link></li>
                            <li><Link to="/" className="text-sm text-muted-foreground hover:text-foreground transition-smooth">Careers</Link></li>
                            <li><Link to="/" className="text-sm text-muted-foreground hover:text-foreground transition-smooth">Blog</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold text-sm mb-4">Legal</h4>
                        <ul className="space-y-3">
                            <li><Link to="/" className="text-sm text-muted-foreground hover:text-foreground transition-smooth">Privacy Policy</Link></li>
                            <li><Link to="/" className="text-sm text-muted-foreground hover:text-foreground transition-smooth">Terms of Service</Link></li>
                            <li><Link to="/" className="text-sm text-muted-foreground hover:text-foreground transition-smooth">Contact</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-sm text-muted-foreground">
                        © {new Date().getFullYear()} Jobby. All rights reserved.
                    </p>
                    <div className="flex items-center gap-4">
                        <a href="#" className="text-muted-foreground hover:text-foreground transition-smooth"><Github className="w-5 h-5" /></a>
                        <a href="#" className="text-muted-foreground hover:text-foreground transition-smooth"><Twitter className="w-5 h-5" /></a>
                        <a href="#" className="text-muted-foreground hover:text-foreground transition-smooth"><Mail className="w-5 h-5" /></a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
