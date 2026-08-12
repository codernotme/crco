import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeftIcon } from "@heroicons/react/24/outline";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background text-foreground px-4 sm:px-6 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-orange-500/10 dark:bg-orange-500/5 rounded-full blur-[100px] -z-10 pointer-events-none" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 dark:bg-amber-500/5 rounded-full blur-[80px] -z-10 pointer-events-none" />
      
      {/* 404 Text */}
      <div className="relative text-center">
        <h1 className="text-[150px] sm:text-[200px] font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-orange-500 to-amber-500 leading-none select-none">
          404
        </h1>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-5xl sm:text-7xl font-bold text-foreground opacity-10 whitespace-nowrap -z-10 select-none">
          PAGE NOT FOUND
        </div>
      </div>

      <div className="max-w-md mx-auto text-center mt-8 space-y-6">
        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
          Lost in the void
        </h2>
        <p className="text-muted-foreground text-lg">
          The bridge to this page seems to be broken. Let's get you back to familiar territory.
        </p>

        <div className="pt-8">
          <Button
            render={<Link href="/" />}
            size="lg"
            className="rounded-full bg-foreground text-background hover:bg-foreground/90 font-semibold px-8 h-12 gap-2"
          >
            <ArrowLeftIcon className="w-5 h-5" />
            Return Home
          </Button>
        </div>
      </div>
    </div>
  );
}
