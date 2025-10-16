import { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import NewsCard from '@/components/NewsCard';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { mockNewsArticles, Category } from '@/data/newsData';
import { 
  Building2, 
  Briefcase, 
  Trophy, 
  Cpu, 
  DollarSign, 
  Film, 
  Heart, 
  Microscope,
  BookmarkCheck,
  Clock,
  Settings
} from 'lucide-react';
import { toast } from 'sonner';

const Personalize = () => {
  const [preferences, setPreferences] = useState<Set<Category>>(new Set(['Technology', 'Business']));
  const [savedArticles, setSavedArticles] = useState<Set<string>>(new Set());
  const [notifications, setNotifications] = useState({
    breaking: true,
    daily: false,
    weekly: true,
  });

  const categories: Array<{ name: Category; icon: typeof Building2; color: string }> = [
    { name: 'Politics', icon: Building2, color: 'category-politics' },
    { name: 'Sports', icon: Trophy, color: 'category-sports' },
    { name: 'Technology', icon: Cpu, color: 'category-technology' },
    { name: 'Finance', icon: DollarSign, color: 'category-finance' },
    { name: 'Business', icon: Briefcase, color: 'category-business' },
    { name: 'Entertainment', icon: Film, color: 'category-entertainment' },
    { name: 'Health', icon: Heart, color: 'category-health' },
    { name: 'Science', icon: Microscope, color: 'category-science' },
  ];

  const togglePreference = (category: Category) => {
    setPreferences((prev) => {
      const newPrefs = new Set(prev);
      if (newPrefs.has(category)) {
        newPrefs.delete(category);
      } else {
        newPrefs.add(category);
      }
      return newPrefs;
    });
    toast.success(`Preferences updated`);
  };

  const handleSaveArticle = (id: string) => {
    setSavedArticles((prev) => {
      const newSaved = new Set(prev);
      if (newSaved.has(id)) {
        newSaved.delete(id);
      } else {
        newSaved.add(id);
      }
      return newSaved;
    });
  };

  const personalizedArticles = mockNewsArticles.filter((article) =>
    preferences.has(article.category)
  );

  const savedArticlesList = mockNewsArticles.filter((article) =>
    savedArticles.has(article.id)
  );

  const recentArticles = mockNewsArticles.slice(0, 6);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-gradient-hero text-white py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center space-y-4">
              <h1 className="text-3xl md:text-4xl font-bold">Your Personalized Feed</h1>
              <p className="text-lg text-white/90">
                Customize your news experience and never miss what matters to you.
              </p>
            </div>
          </div>
        </section>

        <div className="container mx-auto px-4 py-12">
          <Tabs defaultValue="feed" className="space-y-8">
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-3">
              <TabsTrigger value="feed">My Feed</TabsTrigger>
              <TabsTrigger value="saved">
                Saved
                {savedArticles.size > 0 && (
                  <Badge variant="secondary" className="ml-2">
                    {savedArticles.size}
                  </Badge>
                )}
              </TabsTrigger>
              <TabsTrigger value="preferences">Preferences</TabsTrigger>
            </TabsList>

            {/* Personalized Feed */}
            <TabsContent value="feed" className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold">Your Personalized News</h2>
                <p className="text-muted-foreground">
                  {personalizedArticles.length} article{personalizedArticles.length !== 1 ? 's' : ''}
                </p>
              </div>

              {preferences.size === 0 ? (
                <Card className="bg-muted/30">
                  <CardContent className="p-12 text-center space-y-4">
                    <Settings className="h-12 w-12 text-muted-foreground mx-auto" />
                    <h3 className="text-xl font-semibold">No Preferences Set</h3>
                    <p className="text-muted-foreground max-w-md mx-auto">
                      Select your favorite categories in the Preferences tab to see personalized news.
                    </p>
                    <Button onClick={() => {
                      const preferencesTab = document.querySelector('[value="preferences"]') as HTMLElement;
                      preferencesTab?.click();
                    }}>
                      Set Preferences
                    </Button>
                  </CardContent>
                </Card>
              ) : personalizedArticles.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {personalizedArticles.map((article) => (
                    <NewsCard
                      key={article.id}
                      article={article}
                      onSave={handleSaveArticle}
                      isSaved={savedArticles.has(article.id)}
                    />
                  ))}
                </div>
              ) : (
                <Card className="bg-muted/30">
                  <CardContent className="p-12 text-center">
                    <p className="text-muted-foreground">
                      No articles available for your selected categories at the moment.
                    </p>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            {/* Saved Articles */}
            <TabsContent value="saved" className="space-y-6">
              <div className="flex items-center gap-2">
                <BookmarkCheck className="h-6 w-6 text-primary" />
                <h2 className="text-2xl font-bold">Saved Articles</h2>
              </div>

              {savedArticlesList.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {savedArticlesList.map((article) => (
                    <NewsCard
                      key={article.id}
                      article={article}
                      onSave={handleSaveArticle}
                      isSaved={true}
                    />
                  ))}
                </div>
              ) : (
                <Card className="bg-muted/30">
                  <CardContent className="p-12 text-center space-y-4">
                    <BookmarkCheck className="h-12 w-12 text-muted-foreground mx-auto" />
                    <h3 className="text-xl font-semibold">No Saved Articles</h3>
                    <p className="text-muted-foreground max-w-md mx-auto">
                      Articles you bookmark will appear here for easy access later.
                    </p>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            {/* Preferences */}
            <TabsContent value="preferences" className="space-y-8">
              {/* Category Preferences */}
              <Card>
                <CardHeader>
                  <CardTitle>Topic Preferences</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Select the categories you're interested in to personalize your feed.
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {categories.map((category) => {
                      const Icon = category.icon;
                      const isSelected = preferences.has(category.name);
                      
                      return (
                        <button
                          key={category.name}
                          onClick={() => togglePreference(category.name)}
                          className={`
                            p-4 rounded-lg border-2 transition-all duration-300 text-left
                            ${isSelected 
                              ? 'border-primary bg-primary/10 shadow-md scale-105' 
                              : 'border-border bg-card hover:border-primary/50 hover:scale-105'
                            }
                          `}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-lg ${isSelected ? 'bg-primary/20' : 'bg-muted'}`}>
                              <Icon className={`h-5 w-5 ${isSelected ? 'text-primary' : 'text-muted-foreground'}`} />
                            </div>
                            <span className="font-medium">{category.name}</span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                  <div className="mt-4 text-sm text-muted-foreground">
                    {preferences.size} {preferences.size === 1 ? 'category' : 'categories'} selected
                  </div>
                </CardContent>
              </Card>

              {/* Notification Preferences */}
              <Card>
                <CardHeader>
                  <CardTitle>Notification Preferences</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Choose when you want to be notified about news updates.
                  </p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between py-3 border-b">
                    <div className="space-y-1">
                      <div className="font-medium">Breaking News Alerts</div>
                      <div className="text-sm text-muted-foreground">
                        Get notified about urgent breaking news
                      </div>
                    </div>
                    <Switch
                      checked={notifications.breaking}
                      onCheckedChange={(checked) => {
                        setNotifications({ ...notifications, breaking: checked });
                        toast.success('Notification preferences updated');
                      }}
                    />
                  </div>

                  <div className="flex items-center justify-between py-3 border-b">
                    <div className="space-y-1">
                      <div className="font-medium">Daily Digest</div>
                      <div className="text-sm text-muted-foreground">
                        Receive a summary of top stories every morning
                      </div>
                    </div>
                    <Switch
                      checked={notifications.daily}
                      onCheckedChange={(checked) => {
                        setNotifications({ ...notifications, daily: checked });
                        toast.success('Notification preferences updated');
                      }}
                    />
                  </div>

                  <div className="flex items-center justify-between py-3">
                    <div className="space-y-1">
                      <div className="font-medium">Weekly Roundup</div>
                      <div className="text-sm text-muted-foreground">
                        Get a weekly summary of important news
                      </div>
                    </div>
                    <Switch
                      checked={notifications.weekly}
                      onCheckedChange={(checked) => {
                        setNotifications({ ...notifications, weekly: checked });
                        toast.success('Notification preferences updated');
                      }}
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Reading History */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="h-5 w-5" />
                    Recent Reading History
                  </CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Articles you've recently viewed
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {recentArticles.map((article) => (
                      <NewsCard
                        key={article.id}
                        article={article}
                        onSave={handleSaveArticle}
                        isSaved={savedArticles.has(article.id)}
                      />
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Personalize;
