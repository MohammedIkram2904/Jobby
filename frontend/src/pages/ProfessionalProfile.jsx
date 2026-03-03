import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import apiClient from '../api/client';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Star, Clock, Shield, MapPin, Phone, MessageSquare, ChevronLeft, ImageIcon } from 'lucide-react';

export default function ProfessionalProfile() {
    const { id } = useParams();

    const { data: professional, isLoading } = useQuery({
        queryKey: ['professional', id],
        queryFn: async () => {
            const res = await apiClient.get(`/professionals/${id}`);
            return res.data;
        }
    });

    if (isLoading) {
        return (
            <div className="max-w-5xl mx-auto px-4 md:px-6 py-8">
                <div className="animate-pulse space-y-6">
                    <div className="h-48 bg-muted rounded-2xl"></div>
                    <div className="flex gap-6">
                        <div className="w-28 h-28 rounded-2xl bg-muted"></div>
                        <div className="flex-1 space-y-3">
                            <div className="h-7 bg-muted rounded w-1/3"></div>
                            <div className="h-4 bg-muted rounded w-1/4"></div>
                            <div className="h-4 bg-muted rounded w-full"></div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    if (!professional) {
        return (
            <div className="flex flex-col items-center justify-center py-24 text-center">
                <h2 className="text-2xl font-bold mb-2">Professional not found</h2>
                <p className="text-muted-foreground mb-6">This profile may no longer be available.</p>
                <Link to="/browse"><Button>Browse Professionals</Button></Link>
            </div>
        );
    }

    const profile = professional.professionalProfile;
    const skills = profile?.skills || [];
    const gallery = profile?.workGallery || [];
    const reviews = profile?.reviews || [];
    const rating = profile?.averageRating || 0;

    return (
        <div className="max-w-5xl mx-auto px-4 md:px-6 py-8">
            {/* Back */}
            <Link to="/browse" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-smooth mb-6">
                <ChevronLeft className="w-4 h-4" /> Back to browse
            </Link>

            {/* Hero card */}
            <div className="rounded-2xl border overflow-hidden bg-card mb-8">
                <div className="h-40 md:h-52 bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-pink-500/20 relative">
                    {profile?.availabilityStatus && (
                        <div className="absolute top-4 right-4 flex items-center gap-1.5 bg-green-500/90 text-white text-sm font-medium px-3 py-1.5 rounded-full">
                            <div className="w-2 h-2 bg-white rounded-full pulse-glow"></div>
                            Available Now
                        </div>
                    )}
                </div>

                <div className="px-6 md:px-8 pb-8 -mt-16 relative">
                    <div className="flex flex-col md:flex-row md:items-end gap-5">
                        <div className="w-28 h-28 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-4xl font-bold shadow-xl border-4 border-background">
                            {professional.avatarUrl ? (
                                <img src={professional.avatarUrl} alt={professional.name} className="w-full h-full rounded-2xl object-cover" />
                            ) : (
                                professional.name?.charAt(0)?.toUpperCase()
                            )}
                        </div>
                        <div className="flex-1 pt-4 md:pt-0">
                            <div className="flex items-center gap-3 flex-wrap">
                                <h1 className="text-2xl md:text-3xl font-bold">{professional.name}</h1>
                                {profile?.isVerified && (
                                    <span className="flex items-center gap-1 text-xs font-medium bg-blue-100 text-blue-700 px-2.5 py-1 rounded-full">
                                        <Shield className="w-3.5 h-3.5" /> Verified
                                    </span>
                                )}
                            </div>
                            <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground flex-wrap">
                                <div className="flex items-center gap-1 text-yellow-500 font-semibold">
                                    <Star className="w-4 h-4 fill-current" />
                                    {rating > 0 ? rating.toFixed(1) : 'New'} ({reviews.length} reviews)
                                </div>
                                {profile?.experienceYears > 0 && (
                                    <div className="flex items-center gap-1">
                                        <Clock className="w-4 h-4" />
                                        {profile.experienceYears} years experience
                                    </div>
                                )}
                            </div>
                        </div>
                        <div className="flex gap-2 mt-4 md:mt-0">
                            <Button variant="outline" className="gap-2"><Phone className="w-4 h-4" /> Call</Button>
                            <Button variant="outline" className="gap-2"><MessageSquare className="w-4 h-4" /> Chat</Button>
                            <Link to={`/book/${profile?.id}`}>
                                <Button className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white shadow-md gap-2">
                                    Book Now
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid gap-8 lg:grid-cols-3">
                <div className="lg:col-span-2 space-y-8">
                    {/* About */}
                    <Card>
                        <CardHeader><CardTitle>About</CardTitle></CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground leading-relaxed">
                                {profile?.bio || 'This professional has not added a bio yet.'}
                            </p>
                        </CardContent>
                    </Card>

                    {/* Gallery */}
                    <Card>
                        <CardHeader><CardTitle className="flex items-center gap-2"><ImageIcon className="w-5 h-5" /> Work Gallery</CardTitle></CardHeader>
                        <CardContent>
                            {gallery.length > 0 ? (
                                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                                    {gallery.map((img) => (
                                        <div key={img.id} className="aspect-square rounded-xl overflow-hidden bg-muted">
                                            <img src={img.imageUrl} alt="Work" className="w-full h-full object-cover hover:scale-105 transition-smooth" />
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-muted-foreground text-sm py-4 text-center">No gallery images yet.</p>
                            )}
                        </CardContent>
                    </Card>

                    {/* Reviews */}
                    <Card>
                        <CardHeader><CardTitle>Reviews ({reviews.length})</CardTitle></CardHeader>
                        <CardContent>
                            {reviews.length > 0 ? (
                                <div className="space-y-6">
                                    {reviews.map((review) => (
                                        <div key={review.id} className="border-b last:border-0 pb-5 last:pb-0">
                                            <div className="flex items-center justify-between mb-2">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-9 h-9 rounded-full bg-muted flex items-center justify-center text-sm font-semibold">
                                                        {review.client?.name?.charAt(0) || 'C'}
                                                    </div>
                                                    <div>
                                                        <p className="font-medium text-sm">{review.client?.name || 'Client'}</p>
                                                        <p className="text-xs text-muted-foreground">{new Date(review.createdAt).toLocaleDateString()}</p>
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-0.5">
                                                    {[1, 2, 3, 4, 5].map((s) => (
                                                        <Star key={s} className={`w-4 h-4 ${s <= review.rating ? 'text-yellow-400 fill-current' : 'text-gray-200'}`} />
                                                    ))}
                                                </div>
                                            </div>
                                            {review.comment && <p className="text-sm text-muted-foreground leading-relaxed">{review.comment}</p>}
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-muted-foreground text-sm py-4 text-center">No reviews yet.</p>
                            )}
                        </CardContent>
                    </Card>
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                    <Card>
                        <CardHeader><CardTitle>Skills & Pricing</CardTitle></CardHeader>
                        <CardContent>
                            {skills.length > 0 ? (
                                <div className="space-y-3">
                                    {skills.map((ps) => (
                                        <div key={ps.id} className="flex items-center justify-between p-3 rounded-xl bg-muted/50">
                                            <span className="font-medium text-sm">{ps.skill?.name}</span>
                                            <span className="font-bold text-primary">${ps.pricePerHour}/hr</span>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-muted-foreground text-sm">No skills listed.</p>
                            )}
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader><CardTitle>Quick Info</CardTitle></CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center gap-3 text-sm">
                                <Shield className={`w-5 h-5 ${profile?.isVerified ? 'text-green-500' : 'text-muted-foreground'}`} />
                                <span>{profile?.isVerified ? 'Identity Verified' : 'Verification Pending'}</span>
                            </div>
                            <div className="flex items-center gap-3 text-sm">
                                <Clock className="w-5 h-5 text-muted-foreground" />
                                <span>Member since {new Date(professional.createdAt).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}</span>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
