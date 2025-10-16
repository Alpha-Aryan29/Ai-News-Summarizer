import { Badge } from '@/components/ui/badge';
import { Category } from '@/data/newsData';
import { 
  Building2, 
  Briefcase, 
  Trophy, 
  Cpu, 
  DollarSign, 
  Film, 
  Heart, 
  Microscope,
  Sparkles
} from 'lucide-react';

interface CategoryFilterProps {
  selectedCategory: Category | 'All';
  onSelectCategory: (category: Category | 'All') => void;
}

const categories: Array<{ name: Category | 'All'; icon: typeof Sparkles; color: string }> = [
  { name: 'All', icon: Sparkles, color: 'bg-primary/10 text-primary border-primary/20' },
  { name: 'Politics', icon: Building2, color: 'bg-category-politics/10 text-category-politics border-category-politics/20' },
  { name: 'Sports', icon: Trophy, color: 'bg-category-sports/10 text-category-sports border-category-sports/20' },
  { name: 'Technology', icon: Cpu, color: 'bg-category-technology/10 text-category-technology border-category-technology/20' },
  { name: 'Finance', icon: DollarSign, color: 'bg-category-finance/10 text-category-finance border-category-finance/20' },
  { name: 'Business', icon: Briefcase, color: 'bg-category-business/10 text-category-business border-category-business/20' },
  { name: 'Entertainment', icon: Film, color: 'bg-category-entertainment/10 text-category-entertainment border-category-entertainment/20' },
  { name: 'Health', icon: Heart, color: 'bg-category-health/10 text-category-health border-category-health/20' },
  { name: 'Science', icon: Microscope, color: 'bg-category-science/10 text-category-science border-category-science/20' },
];

const CategoryFilter = ({ selectedCategory, onSelectCategory }: CategoryFilterProps) => {
  return (
    <div className="w-full overflow-x-auto pb-4">
      <div className="flex gap-2 min-w-max px-1">
        {categories.map((category) => {
          const Icon = category.icon;
          const isSelected = selectedCategory === category.name;
          
          return (
            <Badge
              key={category.name}
              variant={isSelected ? "default" : "outline"}
              className={`
                cursor-pointer px-4 py-2 text-sm font-medium transition-all duration-300
                ${isSelected 
                  ? 'bg-primary text-primary-foreground shadow-md scale-105' 
                  : `${category.color} hover:scale-105 hover:shadow-md`
                }
              `}
              onClick={() => onSelectCategory(category.name)}
            >
              <Icon className="h-4 w-4 mr-2" />
              {category.name}
            </Badge>
          );
        })}
      </div>
    </div>
  );
};

export default CategoryFilter;
