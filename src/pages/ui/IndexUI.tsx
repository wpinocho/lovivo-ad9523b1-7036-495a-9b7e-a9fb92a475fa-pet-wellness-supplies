import { ProductCard } from '@/components/ProductCard'
import { FloatingCart } from '@/components/FloatingCart'
import { NewsletterSection } from '@/components/NewsletterSection'
import { EcommerceTemplate } from '@/templates/EcommerceTemplate'
import { HeroSection } from '@/components/HeroSection'
import { PetSelector } from '@/components/PetSelector'
import { CategoryCards } from '@/components/CategoryCards'
import { FeaturesSection } from '@/components/FeaturesSection'
import { Button } from '@/components/ui/button'
import type { UseIndexLogicReturn } from '@/components/headless/HeadlessIndex'

interface IndexUIProps {
  logic: UseIndexLogicReturn
}

export const IndexUI = ({ logic }: IndexUIProps) => {
  const {
    collections,
    loading,
    loadingCollections,
    selectedCollectionId,
    filteredProducts,
    handleViewCollectionProducts,
    handleShowAllProducts,
  } = logic

  return (
    <EcommerceTemplate showCart={true}>
      {/* Hero Section */}
      <HeroSection />

      {/* Pet Selector Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-sm tracking-[0.3em] text-muted-foreground uppercase mb-4">
              Personalized Nutrition
            </p>
            <h2 className="text-3xl md:text-4xl font-serif font-light text-foreground mb-4">
              Find the Perfect Food
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Tell us about your pet and we'll recommend the best nutrition for their needs
            </p>
          </div>
          
          <PetSelector />
        </div>
      </section>

      {/* Categories Section */}
      {!loadingCollections && collections.length > 0 && (
        <section className="py-20 bg-muted/30" id="products-section">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <p className="text-sm tracking-[0.3em] text-muted-foreground uppercase mb-4">
                Our Collections
              </p>
              <h2 className="text-3xl md:text-4xl font-serif font-light text-foreground">
                Premium Products
              </h2>
            </div>
            
            <CategoryCards onSelectCategory={handleViewCollectionProducts} />
          </div>
        </section>
      )}

      {/* Products Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-2xl md:text-3xl font-serif font-light text-foreground">
                {selectedCollectionId 
                  ? collections.find(c => c.id === selectedCollectionId)?.name || 'Products'
                  : 'Featured Products'
                }
              </h2>
              {selectedCollectionId && (
                <p className="text-sm text-muted-foreground mt-2">
                  {collections.find(c => c.id === selectedCollectionId)?.description}
                </p>
              )}
            </div>
            {selectedCollectionId && (
              <Button 
                variant="outline" 
                onClick={handleShowAllProducts}
              >
                View All
              </Button>
            )}
          </div>
          
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="bg-muted rounded-lg h-96 animate-pulse" />
              ))}
            </div>
          ) : filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-muted-foreground text-lg">
                No products available at the moment.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Features Section */}
      <FeaturesSection />

      {/* Newsletter Section */}
      <NewsletterSection />

      <FloatingCart />
    </EcommerceTemplate>
  )
}