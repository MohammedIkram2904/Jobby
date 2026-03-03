import { SignIn } from '@clerk/clerk-react';

export default function SignInPage() {
    return (
        <div className="flex items-center justify-center py-16 md:py-24 px-4">
            <div className="w-full max-w-md">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold tracking-tight">Welcome back</h1>
                    <p className="text-muted-foreground mt-2">Sign in to your Jobby account</p>
                </div>
                <SignIn
                    routing="path"
                    path="/sign-in"
                    signUpUrl="/sign-up"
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
