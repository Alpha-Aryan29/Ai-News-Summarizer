import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Globe, Brain, Filter, User, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const HowItWorks = () => {
  const steps = [
    {
      icon: Globe,
      number: '01',
      title: 'News Aggregation',
      description: 'Our system continuously monitors 50+ trusted news sources worldwide, including Reuters, Bloomberg, Associated Press, and specialized outlets across all major categories.',
      details: ['Real-time API integration', 'Multi-source verification', '24/7 monitoring'],
    },
    {
      icon: Brain,
      number: '02',
      title: 'AI Processing',
      description: 'Articles are processed through state-of-the-art NLP models (BART, T5, PEGASUS) that understand context, extract key information, and generate concise, coherent summaries.',
      details: ['BART for abstractive summarization', 'T5 for context understanding', 'PEGASUS for news optimization'],
    },
    {
      icon: Filter,
      number: '03',
      title: 'Categorization & Filtering',
      description: 'AI automatically categorizes content into Politics, Technology, Sports, Finance, Business, Entertainment, Health, and Science, ensuring organized, relevant delivery.',
      details: ['Smart categorization', 'Trending detection', 'Quality filtering'],
    },
    {
      icon: User,
      number: '04',
      title: 'Personalized Delivery',
      description: 'Summaries are delivered to your personalized feed based on your preferences, with options to save favorites, receive notifications, and adjust summary detail levels.',
      details: ['Custom preferences', 'Saved articles', 'Breaking news alerts'],
    },
  ];

  const metrics = [
    { label: 'Reading Time Reduction', value: '70%' },
    { label: 'Summary Accuracy', value: '95%+' },
    { label: 'Information Retention', value: '98%' },
    { label: 'Update Frequency', value: 'Real-time' },
  ];

  const aiModels = [
    {
      name: 'BART',
      description: 'Bidirectional and Auto-Regressive Transformers excel at understanding full context and generating fluent, natural summaries.',
    },
    {
      name: 'T5',
      description: 'Text-to-Text Transfer Transformer treats every NLP task as text generation, ensuring consistent, high-quality output.',
    },
    {
      name: 'PEGASUS',
      description: 'Pre-training with Extracted Gap-sentences for Abstractive SUmmarization, specifically optimized for news articles.',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-hero text-white py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center space-y-6 animate-fade-in">
              <h1 className="text-4xl md:text-5xl font-bold">How NewsAI Works</h1>
              <p className="text-lg md:text-xl text-white/90 leading-relaxed">
                Discover the technology and process that transforms thousands of news articles 
                into concise, accurate summaries every day.
              </p>
            </div>
          </div>
        </section>

        {/* Process Flow */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto space-y-16">
              {steps.map((step, index) => {
                const Icon = step.icon;
                const isEven = index % 2 === 0;
                
                return (
                  <div
                    key={index}
                    className={`flex flex-col ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} gap-8 items-center animate-slide-up`}
                    style={{ animationDelay: `${index * 0.2}s` }}
                  >
                    {/* Icon & Number */}
                    <div className="flex-shrink-0">
                      <div className="relative">
                        <div className="w-32 h-32 rounded-full bg-gradient-hero flex items-center justify-center shadow-elegant">
                          <Icon className="h-16 w-16 text-white" />
                        </div>
                        <div className="absolute -top-2 -right-2 w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center text-xl font-bold shadow-lg">
                          {step.number}
                        </div>
                      </div>
                    </div>

                    {/* Content */}
                    <Card className="flex-1 bg-gradient-card hover:shadow-card-hover transition-all duration-300">
                      <CardContent className="p-8 space-y-4">
                        <h3 className="text-2xl font-bold">{step.title}</h3>
                        <p className="text-muted-foreground leading-relaxed">
                          {step.description}
                        </p>
                        <ul className="space-y-2">
                          {step.details.map((detail, i) => (
                            <li key={i} className="flex items-center gap-2 text-sm">
                              <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" />
                              <span>{detail}</span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Metrics */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center space-y-6 mb-12">
              <h2 className="text-3xl md:text-4xl font-bold">Performance Metrics</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Our AI-powered system delivers exceptional results across key performance indicators.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              {metrics.map((metric, index) => (
                <Card 
                  key={index} 
                  className="bg-gradient-card text-center"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardContent className="p-6 space-y-2">
                    <div className="text-3xl md:text-4xl font-bold bg-gradient-hero bg-clip-text text-transparent">
                      {metric.value}
                    </div>
                    <div className="text-sm text-muted-foreground">{metric.label}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* AI Models */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center space-y-6 mb-12">
                <h2 className="text-3xl md:text-4xl font-bold">The AI Behind NewsAI</h2>
                <p className="text-lg text-muted-foreground">
                  We leverage three cutting-edge NLP models to ensure accuracy and quality.
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                {aiModels.map((model, index) => (
                  <Card 
                    key={index} 
                    className="bg-gradient-card group hover:shadow-card-hover transition-all duration-300"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <CardContent className="p-6 space-y-4">
                      <div className="text-center">
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors mb-4">
                          <Brain className="h-8 w-8 text-primary" />
                        </div>
                        <h3 className="text-xl font-bold mb-2">{model.name}</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {model.description}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Data Privacy */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <Card className="bg-gradient-card border-2 border-primary/20">
                <CardContent className="p-8 md:p-12">
                  <div className="text-center space-y-6">
                    <h2 className="text-3xl md:text-4xl font-bold">Data Privacy & Security</h2>
                    <p className="text-lg text-muted-foreground leading-relaxed">
                      Your privacy is paramount. NewsAI processes news content only—we never store or 
                      analyze personal data beyond your explicit preferences. All data is encrypted, 
                      and you maintain full control with options to export or delete your information 
                      at any time.
                    </p>
                    <div className="grid md:grid-cols-3 gap-6 pt-6">
                      <div className="space-y-2">
                        <CheckCircle2 className="h-6 w-6 text-primary mx-auto" />
                        <div className="font-semibold">End-to-End Encryption</div>
                      </div>
                      <div className="space-y-2">
                        <CheckCircle2 className="h-6 w-6 text-primary mx-auto" />
                        <div className="font-semibold">No Data Selling</div>
                      </div>
                      <div className="space-y-2">
                        <CheckCircle2 className="h-6 w-6 text-primary mx-auto" />
                        <div className="font-semibold">Full User Control</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 bg-gradient-hero text-white">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold">Experience the Future of News</h2>
              <p className="text-lg text-white/90">
                Start getting informed in seconds with AI-powered summaries tailored to your interests.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" variant="secondary" asChild>
                  <Link to="/">
                    Start Reading
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20" asChild>
                  <Link to="/personalize">Personalize Your Feed</Link>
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

export default HowItWorks;
