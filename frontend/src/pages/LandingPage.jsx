import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Search, Shield, Star, Zap, Users, ArrowRight, CheckCircle } from 'lucide-react';

const SKILLS = [
    { name: 'Plumber', icon: '🔧', color: 'from-blue-500 to-cyan-400' },
    { name: 'Electrician', icon: '⚡', color: 'from-yellow-400 to-orange-500' },
    { name: 'Carpenter', icon: '🪵', color: 'from-amber-600 to-yellow-500' },
    { name: 'Painter', icon: '🎨', color: 'from-pink-500 to-rose-400' },
    { name: 'Cleaner', icon: '✨', color: 'from-green-400 to-emerald-500' },
    { name: 'HVAC', icon: '❄️', color: 'from-sky-400 to-blue-500' },
];

const STATS = [
    { label: 'Active Professionals', value: '5,000+' },
    { label: 'Bookings Completed', value: '50,000+' },
    { label: 'Cities Covered', value: '120+' },
    { label: 'Customer Rating', value: '4.9★' },
];

export default function LandingPage() {
    return (
        <div className="flex flex-col">
            {/* Hero Section */}
            <section className="relative overflow-hidden">
                <div className="absolute inset-0 animated-gradient opacity-5"></div>
                <div className="absolute top-20 right-20 w-72 h-72 bg-blue-400/10 rounded-full blur-3xl"></div>
                <div className="absolute bottom-20 left-20 w-96 h-96 bg-purple-400/10 rounded-full blur-3xl"></div>

                <div className="max-w-7xl mx-auto px-4 md:px-6 pt-20 pb-28 relative">
                    <div className="max-w-3xl mx-auto text-center space-y-8">
                        <div className="inline-flex items-center gap-2 bg-primary/10 text-primary text-sm font-medium px-4 py-1.5 rounded-full">
                            <Zap className="w-4 h-4" />
                            Trusted by 50,000+ homeowners
                        </div>

                        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-tight">
                            Hire skilled{' '}
                            <span className="gradient-text">professionals</span>
                            {' '}in minutes
                        </h1>

                        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                            From plumbers to electricians, find verified and reviewed experts ready to help.
                            Book instantly, track in real-time, and pay securely.
                        </p>

                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
                            <Link to="/browse">
                                <Button size="lg" className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-smooth h-13 px-8 text-base gap-2">
                                    <Search className="w-5 h-5" />
                                    Find a Professional
                                </Button>
                            </Link>
                            <Link to="/sign-up">
                                <Button size="lg" variant="outline" className="h-13 px-8 text-base gap-2 hover:bg-muted transition-smooth">
                                    Join as a Pro
                                    <ArrowRight className="w-4 h-4" />
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats */}
            <section className="border-y bg-muted/30">
                <div className="max-w-7xl mx-auto px-4 md:px-6 py-12">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {STATS.map((stat) => (
                            <div key={stat.label} className="text-center">
                                <div className="text-2xl md:text-3xl font-bold gradient-text">{stat.value}</div>
                                <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Browse by Skill */}
            <section className="py-20 md:py-28">
                <div className="max-w-7xl mx-auto px-4 md:px-6">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Browse by Skill</h2>
                        <p className="text-muted-foreground mt-3 max-w-md mx-auto">Find the right professional for any job around your home or business.</p>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                        {SKILLS.map((skill) => (
                            <Link
                                key={skill.name}
                                to={`/browse?skill=${skill.name}`}
                                className="group relative flex flex-col items-center justify-center p-6 rounded-2xl border bg-card hover:shadow-lg transition-smooth hover:-translate-y-1"
                            >
                                <div className={`text-4xl mb-3 group-hover:scale-110 transition-smooth`}>
                                    {skill.icon}
                                </div>
                                <span className="font-medium text-sm">{skill.name}</span>
                                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${skill.color} opacity-0 group-hover:opacity-5 transition-smooth`}></div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* How it Works */}
            <section className="py-20 md:py-28 bg-muted/30">
                <div className="max-w-7xl mx-auto px-4 md:px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold tracking-tight">How It Works</h2>
                        <p className="text-muted-foreground mt-3">Three simple steps to get expert help</p>
                    </div>
                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            { step: '01', title: 'Search & Compare', desc: 'Browse verified professionals by skill, rating, and price. Read real reviews from past clients.', icon: Search },
                            { step: '02', title: 'Book Instantly', desc: 'Choose a time that works, describe the job, and get a confirmed booking in seconds.', icon: Zap },
                            { step: '03', title: 'Get It Done', desc: 'Track your professional in real-time. Pay securely after the job is completed to your satisfaction.', icon: CheckCircle },
                        ].map((item) => (
                            <div key={item.step} className="relative p-8 rounded-2xl bg-card border hover:shadow-lg transition-smooth group">
                                <div className="text-6xl font-black text-muted/40 absolute top-4 right-6">{item.step}</div>
                                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center mb-5 shadow-md group-hover:shadow-lg transition-smooth">
                                    <item.icon className="w-6 h-6 text-white" />
                                </div>
                                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                                <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Trust Badges */}
            <section className="py-20 md:py-28">
                <div className="max-w-7xl mx-auto px-4 md:px-6">
                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="flex items-start gap-4 p-6 rounded-2xl border hover:shadow-md transition-smooth">
                            <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center flex-shrink-0">
                                <Shield className="w-6 h-6 text-green-600" />
                            </div>
                            <div>
                                <h3 className="font-bold text-lg">Verified Professionals</h3>
                                <p className="text-sm text-muted-foreground mt-1">All professionals go through document verification and background checks.</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4 p-6 rounded-2xl border hover:shadow-md transition-smooth">
                            <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center flex-shrink-0">
                                <Star className="w-6 h-6 text-blue-600" />
                            </div>
                            <div>
                                <h3 className="font-bold text-lg">Honest Reviews</h3>
                                <p className="text-sm text-muted-foreground mt-1">Only verified clients who completed a booking can leave reviews.</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4 p-6 rounded-2xl border hover:shadow-md transition-smooth">
                            <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center flex-shrink-0">
                                <Users className="w-6 h-6 text-purple-600" />
                            </div>
                            <div>
                                <h3 className="font-bold text-lg">Satisfaction Guaranteed</h3>
                                <p className="text-sm text-muted-foreground mt-1">We ensure quality work. If unsatisfied, we'll make it right.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 md:py-28">
                <div className="max-w-7xl mx-auto px-4 md:px-6">
                    <div className="relative overflow-hidden rounded-3xl animated-gradient p-12 md:p-20 text-center text-white">
                        <div className="relative z-10 max-w-2xl mx-auto space-y-6">
                            <h2 className="text-3xl md:text-4xl font-bold">Ready to find your expert?</h2>
                            <p className="text-white/80 text-lg">Join thousands of homeowners who trust Jobby to get the job done right.</p>
                            <Link to="/browse">
                                <Button size="lg" className="bg-white text-blue-600 hover:bg-white/90 shadow-xl h-13 px-8 text-base font-semibold mt-4">
                                    Get Started Now
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
