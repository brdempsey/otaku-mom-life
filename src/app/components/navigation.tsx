import Link from "next/link";

export default function Navbar() {
    return (
        <nav className="bg-black p-4">
            <div className="container mx-auto flex space-x-6">
                <Link href="/" className="text-white text-lg font-medium hover:text-gray-300">
                    Home
                </Link>
                <Link href="/blog" className="text-white text-lg font-medium hover:text-gray-300">
                    Blog Posts
                </Link>
            </div>
        </nav>
    );
}
