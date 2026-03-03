import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useAuth } from '@clerk/clerk-react';
import { useEffect, useState } from 'react';
import apiClient, { setAuthToken } from '../api/client';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import {
    DollarSign, Star, Briefcase, Eye, CheckCircle, XCircle, Clock,
    CalendarDays, Loader2, Plus, Upload, ToggleLeft, ToggleRight, TrendingUp
} from 'lucide-react';

const STATUS_STYLES = {
    REQUESTED: { bg: 'bg-yellow-100 text-yellow-700', label: 'Pending' },
    ACCEPTED: { bg: 'bg-blue-100 text-blue-700', label: 'Accepted' },
    ONGOING: { bg: 'bg-purple-100 text-purple-700', label: 'In Progress' },
    COMPLETED: { bg: 'bg-green-100 text-green-700', label: 'Done' },
    CANCELLED: { bg: 'bg-red-100 text-red-700', label: 'Cancelled' },
};

export default function ProfessionalDashboard() {
    const { getToken } = useAuth();
    const queryClient = useQueryClient();
    const [isOnline, setIsOnline] = useState(true);

    useEffect(() => {
        (async () => {
            const token = await getToken();
            setAuthToken(token);
        })();
    }, [getToken]);

    const { data: bookings, isLoading } = useQuery({
        queryKey: ['pro-bookings'],
        queryFn: async () => {
            const token = await getToken();
            setAuthToken(token);
            const res = await apiClient.get('/bookings/my-bookings');
            return res.data;
        }
    });

    const updateStatus = useMutation({
        mutationFn: async ({ id, status }) => {
            const token = await getToken();
            setAuthToken(token);
            return apiClient.patch(`/bookings/${id}/status`, { status });
        },
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ['pro-bookings'] })
    });

    const incoming = bookings?.filter(b => b.status === 'REQUESTED') || [];
    const active = bookings?.filter(b => ['ACCEPTED', 'ONGOING'].includes(b.status)) || [];
    const completed = bookings?.filter(b => b.status === 'COMPLETED') || [];
    const totalEarnings = completed.reduce((sum, b) => sum + b.price, 0);

    return (
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-12">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Professional Hub</h1>
                    <p className="text-muted-foreground mt-1">Manage your bookings, skills, and earnings</p>
                </div>
                <Button
                    variant="outline"
                    className={`gap-2 transition-smooth ${isOnline ? 'bg-green-50 text-green-700 border-green-200 hover:bg-green-100' : 'bg-red-50 text-red-700 border-red-200 hover:bg-red-100'}`}
                    onClick={() => setIsOnline(!isOnline)}
                >
                    {isOnline ? <ToggleRight className="w-5 h-5" /> : <ToggleLeft className="w-5 h-5" />}
                    {isOnline ? 'Online' : 'Offline'}
                </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
                {[
                    { label: 'Total Earnings', value: `$${totalEarnings.toLocaleString()}`, icon: DollarSign, color: 'text-green-500', bg: 'bg-green-50' },
                    { label: 'Jobs Completed', value: completed.length, icon: Briefcase, color: 'text-blue-500', bg: 'bg-blue-50' },
                    { label: 'Avg Rating', value: '★ 4.9', icon: Star, color: 'text-yellow-500', bg: 'bg-yellow-50' },
                    { label: 'Pending Requests', value: incoming.length, icon: Clock, color: 'text-purple-500', bg: 'bg-purple-50' },
                ].map((stat) => (
                    <Card key={stat.label} className="hover:shadow-md transition-smooth">
                        <CardContent className="flex items-center gap-4 p-5">
                            <div className={`w-11 h-11 rounded-xl ${stat.bg} flex items-center justify-center`}>
                                <stat.icon className={`w-5 h-5 ${stat.color}`} />
                            </div>
                            <div>
                                <p className="text-2xl font-bold">{stat.value}</p>
                                <p className="text-xs text-muted-foreground">{stat.label}</p>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="grid gap-8 lg:grid-cols-3">
                {/* Main Content */}
                <div className="lg:col-span-2 space-y-8">
                    {/* Incoming Requests */}
                    <div>
                        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                            Incoming Requests
                            {incoming.length > 0 && (
                                <span className="bg-yellow-100 text-yellow-700 text-xs font-semibold px-2.5 py-0.5 rounded-full">{incoming.length}</span>
                            )}
                        </h2>
                        {isLoading ? (
                            <div className="space-y-4">{[1, 2].map(i => <div key={i} className="h-32 bg-muted animate-pulse rounded-2xl"></div>)}</div>
                        ) : incoming.length > 0 ? (
                            <div className="space-y-4">
                                {incoming.map((booking) => (
                                    <Card key={booking.id} className="border-l-4 border-l-yellow-400 hover:shadow-md transition-smooth">
                                        <CardContent className="p-6">
                                            <div className="flex flex-col md:flex-row justify-between gap-4">
                                                <div className="flex items-start gap-4">
                                                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-yellow-400 to-orange-500 text-white flex items-center justify-center text-lg font-bold flex-shrink-0">
                                                        {booking.client?.name?.charAt(0) || 'C'}
                                                    </div>
                                                    <div>
                                                        <h3 className="font-semibold text-lg">{booking.client?.name || 'Client'}</h3>
                                                        <div className="flex items-center gap-3 mt-1 text-sm text-muted-foreground">
                                                            <span className="flex items-center gap-1"><CalendarDays className="w-3.5 h-3.5" />{new Date(booking.scheduledAt).toLocaleDateString()}</span>
                                                            <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{new Date(booking.scheduledAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                                        </div>
                                                        <p className="text-sm mt-1">📍 {booking.address}</p>
                                                        <p className="font-bold text-lg mt-2 gradient-text">${booking.price}</p>
                                                    </div>
                                                </div>
                                                <div className="flex gap-2 items-start">
                                                    <Button
                                                        className="bg-green-600 hover:bg-green-700 text-white gap-1"
                                                        onClick={() => updateStatus.mutate({ id: booking.id, status: 'ACCEPTED' })}
                                                        disabled={updateStatus.isPending}
                                                    >
                                                        {updateStatus.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <CheckCircle className="w-4 h-4" />}
                                                        Accept
                                                    </Button>
                                                    <Button
                                                        variant="outline"
                                                        className="text-destructive border-destructive/30 hover:bg-destructive/10 gap-1"
                                                        onClick={() => updateStatus.mutate({ id: booking.id, status: 'CANCELLED' })}
                                                        disabled={updateStatus.isPending}
                                                    >
                                                        <XCircle className="w-4 h-4" /> Decline
                                                    </Button>
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>
                                ))}
                            </div>
                        ) : (
                            <Card>
                                <CardContent className="flex flex-col items-center justify-center py-12 text-center">
                                    <div className="w-14 h-14 rounded-full bg-muted flex items-center justify-center mb-4">
                                        <Clock className="w-6 h-6 text-muted-foreground" />
                                    </div>
                                    <p className="font-medium">No pending requests</p>
                                    <p className="text-sm text-muted-foreground mt-1">New booking requests will appear here.</p>
                                </CardContent>
                            </Card>
                        )}
                    </div>

                    {/* Active Jobs */}
                    {active.length > 0 && (
                        <div>
                            <h2 className="text-xl font-bold mb-4">Active Jobs</h2>
                            <div className="space-y-3">
                                {active.map((booking) => (
                                    <Card key={booking.id} className="border-l-4 border-l-blue-400">
                                        <CardContent className="flex justify-between items-center p-5">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center text-sm font-bold text-blue-600">
                                                    {booking.client?.name?.charAt(0) || 'C'}
                                                </div>
                                                <div>
                                                    <p className="font-medium">{booking.client?.name}</p>
                                                    <p className="text-xs text-muted-foreground">{new Date(booking.scheduledAt).toLocaleDateString()}</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <span className={`px-3 py-1 rounded-full text-xs font-medium ${STATUS_STYLES[booking.status]?.bg}`}>
                                                    {STATUS_STYLES[booking.status]?.label}
                                                </span>
                                                {booking.status === 'ACCEPTED' && (
                                                    <Button size="sm" onClick={() => updateStatus.mutate({ id: booking.id, status: 'ONGOING' })}>Start Job</Button>
                                                )}
                                                {booking.status === 'ONGOING' && (
                                                    <Button size="sm" className="bg-green-600 hover:bg-green-700" onClick={() => updateStatus.mutate({ id: booking.id, status: 'COMPLETED' })}>Complete</Button>
                                                )}
                                            </div>
                                        </CardContent>
                                    </Card>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                    <Card className="hover:shadow-md transition-smooth">
                        <CardHeader><CardTitle className="flex items-center gap-2"><TrendingUp className="w-5 h-5" /> Earnings</CardTitle></CardHeader>
                        <CardContent>
                            <p className="text-3xl font-bold gradient-text">${totalEarnings.toLocaleString()}</p>
                            <p className="text-sm text-muted-foreground mt-1">From {completed.length} completed jobs</p>
                            <div className="mt-4 h-2 bg-muted rounded-full overflow-hidden">
                                <div className="h-full bg-gradient-to-r from-blue-500 to-purple-600 rounded-full" style={{ width: `${Math.min(100, (completed.length / Math.max(bookings?.length || 1, 1)) * 100)}%` }}></div>
                            </div>
                            <p className="text-xs text-muted-foreground mt-2">{completed.length}/{bookings?.length || 0} jobs completed</p>
                        </CardContent>
                    </Card>

                    <Card className="hover:shadow-md transition-smooth">
                        <CardHeader><CardTitle>Skills</CardTitle></CardHeader>
                        <CardContent>
                            <div className="space-y-2 mb-4">
                                <div className="flex items-center justify-between p-3 rounded-xl bg-muted/50">
                                    <span className="text-sm font-medium">Plumber</span>
                                    <span className="text-sm font-bold text-primary">$45/hr</span>
                                </div>
                            </div>
                            <Button variant="outline" className="w-full gap-2"><Plus className="w-4 h-4" /> Add Skill</Button>
                        </CardContent>
                    </Card>

                    <Card className="hover:shadow-md transition-smooth">
                        <CardHeader><CardTitle>Work Gallery</CardTitle></CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-2 gap-2 mb-4">
                                <div className="aspect-square bg-muted rounded-xl flex items-center justify-center">
                                    <Upload className="w-6 h-6 text-muted-foreground" />
                                </div>
                            </div>
                            <Button variant="outline" className="w-full gap-2"><Upload className="w-4 h-4" /> Upload Photos</Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
