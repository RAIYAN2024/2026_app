import { TrendingUp, Users, BarChart3 } from "lucide-react";

const LoginHero = () => {
  return (
    <div className="relative flex h-full flex-col justify-center bg-background p-8 lg:p-12 xl:p-16 overflow-hidden">
      <div className="relative z-10 max-w-lg">
        {/* Logo/Brand */}
        <div className="mb-8 animate-fade-up">
          <div className="inline-flex items-center gap-2 rounded-full bg-hero-accent/20 px-4 py-2 text-hero-accent">
            <TrendingUp className="h-5 w-5" />
            <span className="text-sm font-semibold">
              Business Growth Platform
            </span>
          </div>
        </div>

        {/* Main Headline */}
        <h1 className="font-display text-4xl font-bold leading-tight text-hero sm:text-5xl lg:text-6xl xl:text-7xl animate-fade-up-delay">
          GROW YOUR
          <br />
          <span className="text-hero-accent">BUSINESS</span>
          <br />
          WITH US!
        </h1>

        {/* Description */}
        <p className="mt-6 text-lg text-hero-muted max-w-md animate-fade-up-delay-2">
          Join thousands of entrepreneurs who have scaled their businesses using
          our powerful growth tools and insights.
        </p>

        {/* Stats */}
        <div className="mt-10 grid grid-cols-2 gap-6 animate-fade-up-delay-2">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-hero-accent/20">
              <Users className="h-6 w-6 text-hero-accent" />
            </div>
            <div>
              <p className="text-2xl font-bold text-hero">50K+</p>
              <p className="text-sm text-hero-muted">Active Users</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-hero-accent/20">
              <BarChart3 className="h-6 w-6 text-hero-accent" />
            </div>
            <div>
              <p className="text-2xl font-bold text-hero">200%</p>
              <p className="text-sm text-hero-muted">Avg. Growth</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom decoration */}
      <div className="absolute bottom-8 left-8 lg:left-12 xl:left-16">
        <p className="text-xs text-hero-muted/60">
          © 2024 GrowthCo. All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default LoginHero;
