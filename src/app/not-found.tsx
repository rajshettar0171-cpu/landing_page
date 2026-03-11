import Link from "next/link"

export default function NotFound() {
    return (
        <div className="min-h-screen bg-secondary flex items-center justify-center">
            <div className="text-center px-4">
                <div className="text-8xl mb-4">🔍</div>
                <h1 className="text-4xl font-bold text-text-dark mb-2">Page Not Found</h1>
                <p className="text-text-light mb-8 max-w-md mx-auto">
                    The page you're looking for doesn't exist or has been moved.
                </p>
                <div className="flex gap-4 justify-center">
                    <Link
                        href="/"
                        className="bg-primary text-white px-6 py-3 rounded-button hover:bg-primary/90"
                    >
                        Go Home
                    </Link>
                    <Link
                        href="/dashboard"
                        className="border border-primary text-primary px-6 py-3 rounded-button hover:bg-primary/5"
                    >
                        Dashboard
                    </Link>
                </div>
            </div>
        </div>
    )
}
