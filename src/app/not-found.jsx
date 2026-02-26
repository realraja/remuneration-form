// app/not-found.tsx
import Link from "next/link";
import Image from "next/image";
import { appLogoImg } from "@/constants/websiteData";

export default function NotFound() {
  return (
    <div className="bg-gradient-to-b py-16 from-slate-50 to-slate-100 dark:from-gray-950 dark:to-gray-900 flex flex-col items-center justify-center px-4">
      <div className="text-center max-w-md">
        {/* Logo */}
        <div className="mb-8 flex justify-center">
          <Link href="/" className="block transition-transform hover:scale-105 duration-300">
            <Image
              src={appLogoImg}           // ← change if your logo is in different path
              alt="Your Site Name"
              width={500}
              height={500}
              priority
              className="drop-shadow-xl h-20 w-fit"
            />
          </Link>
        </div>

        <h1 className="text-8xl md:text-9xl font-black text-slate-800 dark:text-slate-100 tracking-tight">
          404
        </h1>

        <h2 className="mt-4 text-3xl md:text-4xl font-bold text-slate-700 dark:text-slate-300">
          Page not found
        </h2>

        <p className="mt-6 text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
          Oops! The page you&apos;re looking for seems to have wandered off into the void.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center px-8 py-4 text-base font-medium rounded-xl bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-indigo-500/20 transition-all hover:shadow-indigo-600/30 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
          >
            Return to Home
          </Link>

          {/* <Link
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-4 text-base font-medium rounded-xl bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition-all shadow-sm"
          >
            Contact Support
          </Link> */}
        </div>
      </div>

      {/* Optional subtle floating elements / decoration */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-indigo-500/10 dark:bg-indigo-600/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-purple-500/10 dark:bg-purple-600/10 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
}