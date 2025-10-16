import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { ArrowRight, Zap, Shield, Clock } from 'lucide-react';
import heroImage from '@/assets/hero-news.jpg';

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-hero">
      <div className="absolute inset-0 bg-gradient-overlay opacity-50" />
      
      <div className="container relative mx-auto px-4 py-20 md:py-32">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8 text-white animate-slide-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20">
              <Zap className="h-4 w-4 text-yellow-300" />
              <span className="text-sm font-medium">Powered by BART, T5 & PEGASUS AI</span>
            </div>

            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              Get Informed in{' '}
              <span className="text-yellow-300">30 Seconds</span>
            </h1>

            <p className="text-lg md:text-xl text-white/90 leading-relaxed">
              AI-powered news summaries from trusted sources worldwide. Stay updated without the information overload.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" variant="secondary" className="group" asChild>
                <Link to="#news-feed">
                  Explore News
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20" asChild>
                <Link to="/how-it-works">How It Works</Link>
              </Button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-white/10 backdrop-blur-sm">
                  <Clock className="h-5 w-5 text-yellow-300" />
                </div>
                <div>
                  <h3 className="font-semibold text-sm">Save Time</h3>
                  <p className="text-sm text-white/70">70% shorter reads</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-white/10 backdrop-blur-sm">
                  <Shield className="h-5 w-5 text-yellow-300" />
                </div>
                <div>
                  <h3 className="font-semibold text-sm">Unbiased</h3>
                  <p className="text-sm text-white/70">Fact-based AI</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-white/10 backdrop-blur-sm">
                  <Zap className="h-5 w-5 text-yellow-300" />
                </div>
                <div>
                  <h3 className="font-semibold text-sm">Real-time</h3>
                  <p className="text-sm text-white/70">Live updates</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative animate-fade-in">
            <div className="absolute -inset-4 bg-white/10 rounded-2xl blur-3xl" />
            <img
              src={heroImage}
              alt="AI-powered news aggregation visualization"
              className="relative rounded-2xl shadow-elegant border border-white/20"
            />
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 right-20 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl" />
    </section>
  );
};

export default Hero;
