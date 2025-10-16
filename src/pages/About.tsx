import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Brain, Target, Shield, Zap, Users, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';

const About = () => {
  const features = [
    {
      icon: Brain,
      title: 'Advanced AI Technology',
      description: 'Powered by state-of-the-art BART, T5, and PEGASUS models for accurate, concise summaries.',
    },
    {
      icon: Target,
      title: 'Precision Summarization',
      description: 'Our AI reduces article length by 70% while retaining all critical information and context.',
    },
    {
      icon: Shield,
      title: 'Unbiased & Objective',
      description: 'Fact-based summarization without editorial bias, ensuring you get the pure facts.',
    },
    {
      icon: Zap,
      title: 'Real-Time Updates',
      description: 'Stay informed with continuously updated news from trusted sources worldwide.',
    },
    {
      icon: Users,
      title: 'Personalized Experience',
      description: 'Customize your feed based on interests and get notifications for breaking news.',
    },
    {
      icon: TrendingUp,
      title: 'Trending Insights',
      description: 'Discover what matters most with AI-powered trending topic detection.',
    },
  ];

  const stats = [
    { value: '10,000+', label: 'Articles Summarized Daily' },
    { value: '50+', label: 'Trusted News Sources' },
    { value: '95%', label: 'Accuracy Rate' },
    { value: '30sec', label: 'Average Reading Time' },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-hero text-white py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center space-y-6 animate-fade-in">
              <h1 className="text-4xl md:text-5xl font-bold">About NewsAI</h1>
              <p className="text-lg md:text-xl text-white/90 leading-relaxed">
                We're revolutionizing how people consume news by leveraging cutting-edge AI to deliver 
                concise, accurate summaries that respect your time while keeping you fully informed.
              </p>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-12 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center space-y-2 animate-scale-in" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="text-3xl md:text-4xl font-bold bg-gradient-hero bg-clip-text text-transparent">
                    {stat.value}
                  </div>
                  <div className="text-sm md:text-base text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center space-y-6 mb-16">
                <h2 className="text-3xl md:text-4xl font-bold">Our Mission</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  In an age of information overload, we believe everyone deserves access to clear, 
                  unbiased news summaries that help them stay informed without sacrificing hours of their day.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <Card className="bg-gradient-card">
                  <CardContent className="p-6 space-y-4">
                    <h3 className="text-xl font-semibold">What We Do</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      NewsAI aggregates news from over 50 trusted sources globally, processes them through 
                      advanced AI models (BART, T5, PEGASUS), and generates concise summaries that capture 
                      the essence of each story in 2-3 sentences.
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-card">
                  <CardContent className="p-6 space-y-4">
                    <h3 className="text-xl font-semibold">Why It Matters</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      The average person spends 2+ hours daily consuming news. Our AI-powered summaries 
                      reduce this to 30 minutes while ensuring you don't miss critical information across 
                      politics, tech, sports, finance, and more.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center space-y-6 mb-16">
              <h2 className="text-3xl md:text-4xl font-bold">Why Choose NewsAI</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Combining advanced natural language processing with user-centric design to deliver 
                the ultimate news consumption experience.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <Card 
                    key={index} 
                    className="bg-gradient-card group hover:shadow-card-hover transition-all duration-300"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <CardContent className="p-6 space-y-4">
                      <div className="p-3 rounded-lg bg-primary/10 w-fit group-hover:bg-primary/20 transition-colors">
                        <Icon className="h-6 w-6 text-primary" />
                      </div>
                      <h3 className="text-xl font-semibold">{feature.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {feature.description}
                      </p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Privacy & Security */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto bg-gradient-card rounded-2xl p-8 md:p-12 shadow-elegant">
              <div className="text-center space-y-6">
                <div className="inline-flex p-4 rounded-full bg-primary/10">
                  <Shield className="h-8 w-8 text-primary" />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold">Privacy-First Approach</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Your data stays yours. We never sell user information, and our AI models operate 
                  independently without storing personal reading habits. Your preferences are encrypted 
                  and can be deleted at any time.
                </p>
                <Button size="lg" asChild>
                  <Link to="/how-it-works">Learn How It Works</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-hero text-white">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold">Ready to Transform Your News Experience?</h2>
              <p className="text-lg text-white/90">
                Join thousands of informed readers who save hours every week with NewsAI.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" variant="secondary" asChild>
                  <Link to="/">Explore News Feed</Link>
                </Button>
                <Button size="lg" variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20" asChild>
                  <Link to="/personalize">Personalize Feed</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;
