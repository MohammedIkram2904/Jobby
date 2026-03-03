import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { useAuth } from '@clerk/clerk-react';
import apiClient, { setAuthToken } from '../api/client';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { CalendarDays, MapPin, DollarSign, Loader2, CheckCircle, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function BookingPage() {
    const { professionalId } = useParams();
    const navigate = useNavigate();
    const { getToken } = useAuth();

    const [form, setForm] = useState({
        address: '',
        scheduledAt: '',
        price: '',
        description: ''
    });

    const bookingMutation = useMutation({
        mutationFn: async (data) => {
            const token = await getToken();
            setAuthToken(token);
            return apiClient.post('/bookings', {
                professionalId,
                address: data.address,
                scheduledAt: data.scheduledAt,
                price: parseFloat(data.price),
            });
        },
        onSuccess: () => {
            navigate('/dashboard');
        }
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        bookingMutation.mutate(form);
    };

    return (
        <div className="max-w-2xl mx-auto px-4 md:px-6 py-8 md:py-12">
            <Link to="/browse" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-smooth mb-6">
                <ArrowLeft className="w-4 h-4" /> Back to browse
            </Link>

            <div className="text-center mb-8">
                <h1 className="text-3xl font-bold tracking-tight">Book a Professional</h1>
                <p className="text-muted-foreground mt-2">Fill in the details to schedule your service</p>
            </div>

            {bookingMutation.isSuccess ? (
                <Card className="border-green-200">
                    <CardContent className="flex flex-col items-center justify-center py-16 text-center">
                        <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-5">
                            <CheckCircle className="w-8 h-8 text-green-600" />
                        </div>
                        <h2 className="text-2xl font-bold mb-2">Booking Confirmed!</h2>
                        <p className="text-muted-foreground mb-6">Your request has been sent. The professional will respond shortly.</p>
                        <Link to="/dashboard">
                            <Button className="bg-gradient-to-r from-blue-500 to-purple-600 text-white">Go to Dashboard</Button>
                        </Link>
                    </CardContent>
                </Card>
            ) : (
                <Card>
                    <CardContent className="p-8">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="space-y-2">
                                <Label htmlFor="address" className="flex items-center gap-2">
                                    <MapPin className="w-4 h-4 text-muted-foreground" /> Service Address
                                </Label>
                                <Input
                                    id="address"
                                    placeholder="Enter your full address"
                                    value={form.address}
                                    onChange={(e) => setForm({ ...form, address: e.target.value })}
                                    required
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="scheduledAt" className="flex items-center gap-2">
                                    <CalendarDays className="w-4 h-4 text-muted-foreground" /> Preferred Date & Time
                                </Label>
                                <Input
                                    id="scheduledAt"
                                    type="datetime-local"
                                    value={form.scheduledAt}
                                    onChange={(e) => setForm({ ...form, scheduledAt: e.target.value })}
                                    required
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="price" className="flex items-center gap-2">
                                    <DollarSign className="w-4 h-4 text-muted-foreground" /> Estimated Budget ($)
                                </Label>
                                <Input
                                    id="price"
                                    type="number"
                                    min="1"
                                    placeholder="e.g. 100"
                                    value={form.price}
                                    onChange={(e) => setForm({ ...form, price: e.target.value })}
                                    required
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="description">Job Description (optional)</Label>
                                <textarea
                                    id="description"
                                    rows={4}
                                    placeholder="Describe the work you need done..."
                                    className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                                    value={form.description}
                                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                                />
                            </div>

                            {bookingMutation.isError && (
                                <div className="p-3 rounded-lg bg-destructive/10 text-destructive text-sm">
                                    Booking failed. Please try again.
                                </div>
                            )}

                            <Button
                                type="submit"
                                className="w-full h-12 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white shadow-lg text-base gap-2"
                                disabled={bookingMutation.isPending}
                            >
                                {bookingMutation.isPending ? (
                                    <><Loader2 className="w-5 h-5 animate-spin" /> Booking...</>
                                ) : (
                                    'Confirm Booking'
                                )}
                            </Button>
                        </form>
                    </CardContent>
                </Card>
            )}
        </div>
    );
}
