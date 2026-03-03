import { SignUp } from '@clerk/clerk-react';

export default function SignUpPage() {
    return (
        <div className="flex items-center justify-center py-16 md:py-24 px-4">
            <div className="w-full max-w-md">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold tracking-tight">Create your account</h1>
                    <p className="text-muted-foreground mt-2">Join Jobby as a client or professional</p>
                </div>
                <SignUp
                    routing="path"
                    path="/sign-up"
                    signInUrl="/sign-in"
                    redirectUrl="/dashboard"
                    appearance={{
                        elements: {
                            rootBox: 'mx-auto',
                            card: 'shadow-lg border rounded-2xl',
                        }
                    }}
                />
            </div>
        </div>
    );
}
