import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { useAuth } from '@clerk/clerk-react';
import { useEffect } from 'react';
import apiClient, { setAuthToken } from '../api/client';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { CalendarDays, Clock, DollarSign, Star, CheckCircle, XCircle, Loader2, Search, ArrowRight } from 'lucide-react';

const STATUS_STYLES = {
    REQUESTED: { bg: 'bg-yellow-100 text-yellow-700', label: 'Requested' },
    ACCEPTED: { bg: 'bg-blue-100 text-blue-700', label: 'Accepted' },
    ONGOING: { bg: 'bg-purple-100 text-purple-700', label: 'Ongoing' },
    COMPLETED: { bg: 'bg-green-100 text-green-700', label: 'Completed' },
    CANCELLED: { bg: 'bg-red-100 text-red-700', label: 'Cancelled' },
};

export default function ClientDashboard() {
    const { getToken } = useAuth();
    const queryClient = useQueryClient();

    useEffect(() => {
        (async () => {
            const token = await getToken();
            setAuthToken(token);
        })();
    }, [getToken]);

    const { data: bookings, isLoading } = useQuery({
        queryKey: ['my-bookings'],
        queryFn: async () => {
            const token = await getToken();
            setAuthToken(token);
            const res = await apiClient.get('/bookings/my-bookings');
            return res.data;
        }
    });

    const cancelMutation = useMutation({
        mutationFn: async (bookingId) => {
            const token = await getToken();
            setAuthToken(token);
            return apiClient.patch(`/bookings/${bookingId}/status`, { status: 'CANCELLED' });
        },
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ['my-bookings'] })
    });

    const activeBookings = bookings?.filter(b => !['COMPLETED', 'CANCELLED'].includes(b.status)) || [];
    const pastBookings = bookings?.filter(b => ['COMPLETED', 'CANCELLED'].includes(b.status)) || [];

    return (
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-12">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
                    <p className="text-muted-foreground mt-1">Manage your bookings and find professionals</p>
                </div>
                <Link to="/browse">
                    <Button className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white shadow-md gap-2">
                        <Search className="w-4 h-4" /> Find a Pro
                    </Button>
                </Link>
            </div>

            {/* Quick stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
                {[
                    { label: 'Active Bookings', value: activeBookings.length, icon: Clock, color: 'text-blue-500' },
                    { label: 'Completed', value: pastBookings.filter(b => b.status === 'COMPLETED').length, icon: CheckCircle, color: 'text-green-500' },
                    { label: 'Total Spent', value: `$${bookings?.reduce((sum, b) => b.status === 'COMPLETED' ? sum + b.price : sum, 0) || 0}`, icon: DollarSign, color: 'text-purple-500' },
                    { label: 'Reviews Given', value: '—', icon: Star, color: 'text-yellow-500' },
                ].map((stat) => (
                    <Card key={stat.label}>
                        <CardContent className="flex items-center gap-4 p-5">
                            <div className="w-11 h-11 rounded-xl bg-muted flex items-center justify-center">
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

            {/* Active Bookings */}
            <div className="mb-10">
                <h2 className="text-xl font-bold mb-5">Active Bookings</h2>
                {isLoading ? (
                    <div className="space-y-4">
                        {[1, 2].map(i => <div key={i} className="h-28 bg-muted animate-pulse rounded-2xl"></div>)}
                    </div>
                ) : activeBookings.length > 0 ? (
                    <div className="space-y-4">
                        {activeBookings.map((booking) => (
                            <Card key={booking.id} className="hover:shadow-md transition-smooth">
                                <CardContent className="flex flex-col md:flex-row justify-between items-start md:items-center p-6 gap-4">
                                    <div className="flex items-start gap-4">
                                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 text-white flex items-center justify-center font-bold text-lg flex-shrink-0">
                                            {booking.professional?.user?.name?.charAt(0) || 'P'}
                                        </div>
                                        <div>
                                            <h3 className="font-semibold">{booking.professional?.user?.name || 'Professional'}</h3>
                                            <div className="flex items-center gap-3 mt-1 text-sm text-muted-foreground">
                                                <span className="flex items-center gap-1"><CalendarDays className="w-3.5 h-3.5" />{new Date(booking.scheduledAt).toLocaleDateString()}</span>
                                                <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{new Date(booking.scheduledAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                            </div>
                                            <p className="text-xs text-muted-foreground mt-1">📍 {booking.address}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3 w-full md:w-auto">
                                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${STATUS_STYLES[booking.status]?.bg}`}>
                                            {STATUS_STYLES[booking.status]?.label}
                                        </span>
                                        <span className="font-bold text-lg">${booking.price}</span>
                                        {booking.status === 'REQUESTED' && (
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                className="text-destructive border-destructive/30 hover:bg-destructive/10"
                                                onClick={() => cancelMutation.mutate(booking.id)}
                                                disabled={cancelMutation.isPending}
                                            >
                                                {cancelMutation.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Cancel'}
                                            </Button>
                                        )}
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                ) : (
                    <Card>
                        <CardContent className="flex flex-col items-center justify-center py-16 text-center">
                            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
                                <CalendarDays className="w-7 h-7 text-muted-foreground" />
                            </div>
                            <h3 className="font-semibold text-lg mb-1">No active bookings</h3>
                            <p className="text-sm text-muted-foreground mb-5">Find a professional and make your first booking!</p>
                            <Link to="/browse"><Button className="gap-2">Browse Pros <ArrowRight className="w-4 h-4" /></Button></Link>
                        </CardContent>
                    </Card>
                )}
            </div>

            {/* Past Bookings */}
            {pastBookings.length > 0 && (
                <div>
                    <h2 className="text-xl font-bold mb-5">Past Bookings</h2>
                    <div className="space-y-3">
                        {pastBookings.map((booking) => (
                            <Card key={booking.id} className="opacity-80">
                                <CardContent className="flex justify-between items-center p-5">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center text-sm font-semibold">
                                            {booking.professional?.user?.name?.charAt(0) || 'P'}
                                        </div>
                                        <div>
                                            <p className="font-medium text-sm">{booking.professional?.user?.name || 'Professional'}</p>
                                            <p className="text-xs text-muted-foreground">{new Date(booking.scheduledAt).toLocaleDateString()}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${STATUS_STYLES[booking.status]?.bg}`}>
                                            {STATUS_STYLES[booking.status]?.label}
                                        </span>
                                        <span className="font-semibold">${booking.price}</span>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
