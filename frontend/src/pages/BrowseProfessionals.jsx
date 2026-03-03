import { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import apiClient from '../api/client';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Search, Star, MapPin, Clock, Filter, ChevronDown } from 'lucide-react';

const SKILL_OPTIONS = ['All', 'Plumber', 'Electrician', 'Carpenter', 'Painter', 'Cleaner', 'HVAC Technician', 'Pest Control', 'Landscaper'];

export default function BrowseProfessionals() {
    const [searchParams] = useSearchParams();
    const initialSkill = searchParams.get('skill') || '';
    const [search, setSearch] = useState('');
    const [selectedSkill, setSelectedSkill] = useState(initialSkill);
    const [sortBy, setSortBy] = useState('rating');

    const { data: professionals, isLoading } = useQuery({
        queryKey: ['professionals', selectedSkill],
        queryFn: async () => {
            const params = {};
            if (selectedSkill && selectedSkill !== 'All') params.skill = selectedSkill;
            const res = await apiClient.get('/professionals', { params });
            return res.data;
        }
    });

    const filtered = useMemo(() => {
        if (!professionals) return [];
        let list = professionals;
        if (search) {
            list = list.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));
        }
        if (sortBy === 'rating') {
            list = [...list].sort((a, b) => (b.professionalProfile?.averageRating || 0) - (a.professionalProfile?.averageRating || 0));
        } else if (sortBy === 'price') {
            list = [...list].sort((a, b) => {
                const aPrice = a.professionalProfile?.skills?.[0]?.pricePerHour || 0;
                const bPrice = b.professionalProfile?.skills?.[0]?.pricePerHour || 0;
                return aPrice - bPrice;
            });
        }
        return list;
    }, [professionals, search, sortBy]);

    return (
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-12">
            {/* Header */}
            <div className="mb-8">
                <h1 className="text-3xl md:text-4xl font-bold tracking-tight">Find Professionals</h1>
                <p className="text-muted-foreground mt-2">Browse verified and rated experts near you</p>
            </div>

            {/* Filters */}
            <div className="flex flex-col md:flex-row gap-4 mb-8">
                <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                        placeholder="Search by name..."
                        className="pl-10"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                <div className="flex gap-2 flex-wrap">
                    {SKILL_OPTIONS.map((skill) => (
                        <button
                            key={skill}
                            onClick={() => setSelectedSkill(skill === 'All' ? '' : skill)}
                            className={`px-4 py-2 rounded-full text-sm font-medium transition-smooth border ${(skill === 'All' && !selectedSkill) || selectedSkill === skill
                                    ? 'bg-primary text-primary-foreground border-primary shadow-md'
                                    : 'bg-card text-muted-foreground border-border hover:border-primary/50 hover:text-foreground'
                                }`}
                        >
                            {skill}
                        </button>
                    ))}
                </div>
            </div>

            {/* Sort */}
            <div className="flex items-center justify-between mb-6">
                <p className="text-sm text-muted-foreground">
                    {isLoading ? '...' : `${filtered.length} professional${filtered.length !== 1 ? 's' : ''} found`}
                </p>
                <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground">Sort by:</span>
                    <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        className="text-sm font-medium bg-transparent border rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                        <option value="rating">Top Rated</option>
                        <option value="price">Lowest Price</option>
                    </select>
                </div>
            </div>

            {/* Grid */}
            {isLoading ? (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {[1, 2, 3, 4, 5, 6].map(i => (
                        <div key={i} className="rounded-2xl border bg-card overflow-hidden">
                            <div className="h-48 bg-muted animate-pulse"></div>
                            <div className="p-6 space-y-3">
                                <div className="h-5 bg-muted animate-pulse rounded w-2/3"></div>
                                <div className="h-4 bg-muted animate-pulse rounded w-1/2"></div>
                                <div className="h-4 bg-muted animate-pulse rounded w-full"></div>
                                <div className="flex gap-2 pt-2">
                                    <div className="h-8 bg-muted animate-pulse rounded-full w-20"></div>
                                    <div className="h-8 bg-muted animate-pulse rounded-full w-24"></div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : filtered.length > 0 ? (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {filtered.map(pro => (
                        <ProfessionalCard key={pro.id} professional={pro} />
                    ))}
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center py-20 text-center">
                    <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mb-6">
                        <Search className="w-8 h-8 text-muted-foreground" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">No professionals found</h3>
                    <p className="text-muted-foreground max-w-sm">Try adjusting your search or filters to find what you're looking for.</p>
                    <Button variant="outline" className="mt-6" onClick={() => { setSearch(''); setSelectedSkill(''); }}>
                        Clear Filters
                    </Button>
                </div>
            )}
        </div>
    );
}

function ProfessionalCard({ professional }) {
    const profile = professional.professionalProfile;
    const skills = profile?.skills || [];
    const rating = profile?.averageRating || 0;
    const isOnline = profile?.availabilityStatus;

    return (
        <Card className="overflow-hidden group hover:shadow-lg transition-smooth hover:-translate-y-1 border">
            {/* Cover gradient */}
            <div className="h-24 bg-gradient-to-r from-blue-500/20 to-purple-500/20 relative">
                {isOnline && (
                    <div className="absolute top-3 right-3 flex items-center gap-1.5 bg-green-500/90 text-white text-xs font-medium px-2.5 py-1 rounded-full">
                        <div className="w-1.5 h-1.5 bg-white rounded-full pulse-glow"></div>
                        Online
                    </div>
                )}
            </div>

            <CardContent className="pt-0 px-6 pb-6 -mt-8 relative">
                {/* Avatar */}
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-2xl font-bold shadow-lg border-4 border-background mb-4">
                    {professional.avatarUrl ? (
                        <img src={professional.avatarUrl} alt={professional.name} className="w-full h-full rounded-2xl object-cover" />
                    ) : (
                        professional.name?.charAt(0)?.toUpperCase()
                    )}
                </div>

                <h3 className="font-bold text-lg">{professional.name}</h3>

                <div className="flex items-center gap-3 mt-1.5 text-sm">
                    <div className="flex items-center gap-1 text-yellow-500">
                        <Star className="w-4 h-4 fill-current" />
                        <span className="font-semibold">{rating > 0 ? rating.toFixed(1) : 'New'}</span>
                    </div>
                    {profile?.experienceYears > 0 && (
                        <div className="flex items-center gap-1 text-muted-foreground">
                            <Clock className="w-3.5 h-3.5" />
                            <span>{profile.experienceYears}y exp</span>
                        </div>
                    )}
                </div>

                <p className="text-sm text-muted-foreground mt-3 line-clamp-2 leading-relaxed">
                    {profile?.bio || "Skilled professional ready to help with your project."}
                </p>

                {/* Skills */}
                <div className="flex flex-wrap gap-1.5 mt-4">
                    {skills.slice(0, 3).map(ps => (
                        <span key={ps.id} className="px-2.5 py-1 bg-primary/8 text-primary text-xs font-medium rounded-full border border-primary/15">
                            {ps.skill?.name} • ${ps.pricePerHour}/hr
                        </span>
                    ))}
                    {skills.length > 3 && (
                        <span className="px-2.5 py-1 bg-muted text-muted-foreground text-xs font-medium rounded-full">
                            +{skills.length - 3} more
                        </span>
                    )}
                </div>

                {/* Action */}
                <div className="flex gap-2 mt-5">
                    <Link to={`/professional/${professional.id}`} className="flex-1">
                        <Button variant="outline" className="w-full transition-smooth">View Profile</Button>
                    </Link>
                    <Link to={`/book/${profile?.id}`}>
                        <Button className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white shadow-md transition-smooth">
                            Book
                        </Button>
                    </Link>
                </div>
            </CardContent>
        </Card>
    );
}
