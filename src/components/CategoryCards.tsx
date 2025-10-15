import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'

interface Category {
  id: string
  name: string
  description: string
  image: string
  productCount: number
}

interface CategoryCardsProps {
  onSelectCategory: (categoryId: string) => void
}

export const CategoryCards = ({ onSelectCategory }: CategoryCardsProps) => {
  const categories: Category[] = [
    {
      id: 'premium-dog-food',
      name: 'Premium Dog Food',
      description: 'Nutritionally balanced meals for every life stage',
      image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600&h=400&fit=crop',
      productCount: 3
    },
    {
      id: 'premium-cat-food',
      name: 'Premium Cat Food',
      description: 'High-quality nutrition crafted for feline health',
      image: 'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=600&h=400&fit=crop',
      productCount: 3
    },
    {
      id: 'health-supplements',
      name: 'Health Supplements',
      description: 'Support wellness and vitality naturally',
      image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&h=400&fit=crop',
      productCount: 6
    }
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {categories.map((category, index) => (
        <Card 
          key={category.id}
          className="group overflow-hidden border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg"
          style={{ animationDelay: `${index * 100}ms` }}
        >
          <CardContent className="p-0">
            {/* Image */}
            <div className="aspect-[4/3] overflow-hidden bg-muted">
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            {/* Content */}
            <div className="p-6 space-y-4">
              <div>
                <h3 className="text-xl font-serif font-medium text-foreground mb-2">
                  {category.name}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {category.description}
                </p>
              </div>

              <div className="flex items-center justify-between pt-2">
                <span className="text-xs text-muted-foreground">
                  {category.productCount} products
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  className="group/btn"
                  onClick={() => onSelectCategory(category.id)}
                >
                  Explore
                  <ArrowRight className="ml-1 h-3 w-3 group-hover/btn:translate-x-1 transition-transform" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}