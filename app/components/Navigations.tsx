"use client";
import { signout } from "@/lib/actions/auth-actions";
import { auth } from "@/lib/auth";
import Link from "next/link";
import { useRouter } from "next/navigation";

type session = typeof auth.$Infer.Session;

export default function Navigation({ session }: { session: session | null }) {
  const router = useRouter();

  return (
    <header>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <svg
                className="w-5 h-5 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                />
              </svg>
            </div>
            <span className="text-xl font-bold text-gray-900">
              Better-Auth Demo
            </span>
          </Link>
        </div>
        <nav className="flex items-center space-x-6">
          <Link href="/">Home</Link>
          {session && <Link href="/product">Products</Link>}
          <Link href="/about">About Us</Link>
          <Link href="/contact">Contact Us</Link>
          {session && (
            <div>
              <button
                onClick={() => {
                  signout();
                  router.push("/auth");
                }}
              >
                Signout
              </button>
            </div>
          )}
          {!session && <Link href="/auth">login</Link>}
        </nav>
      </div>
    </header>
  );
}
