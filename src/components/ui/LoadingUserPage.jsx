import Image from "next/image";

export default function Loading() {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-50 dark:bg-gray-950">
      <div className="relative flex items-center justify-center">
        
        {/* Animated Outer Rings */}
        <div className="absolute h-48 w-48 animate-spin rounded-full border-b-2 border-t-2 border-indigo-500"></div>
        <div className="absolute h-40 w-40 animate-ping rounded-full bg-purple-500/10 opacity-75"></div>
        
        {/* Glowing Background Blur */}
        <div className="absolute h-32 w-32 animate-pulse rounded-full bg-indigo-500/30 blur-2xl"></div>

        {/* Logo Container */}
        <div className="relative animate-bounce duration-1000">
          <Image
            src="/logo.jpg"
            alt="Loading..."
            width={500}
            height={500}
            priority
            className="drop-shadow-2xl transition-transform duration-500 rounded-full size-42 hover:scale-110"
          />
        </div>
      </div>

      {/* Loading Text with Progress Bar Effect */}
      <div className="mt-12 flex flex-col items-center gap-2">
        <span className="text-sm font-medium tracking-widest text-slate-500 dark:text-slate-400 animate-pulse uppercase">
          Loading
        </span>
        <div className="h-1 w-32 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
          <div className="h-full w-full origin-left animate-move-left-right bg-gradient-to-r from-indigo-500 to-purple-500"></div>
        </div>
      </div>
    </div>
  );
}