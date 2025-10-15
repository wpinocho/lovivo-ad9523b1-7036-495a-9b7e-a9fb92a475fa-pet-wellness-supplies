import { Heart, Leaf, Award, Shield } from 'lucide-react'

export const FeaturesSection = () => {
  const features = [
    {
      icon: Heart,
      title: 'Made with Love',
      description: 'Every product is crafted with care and dedication to your pet\'s wellbeing'
    },
    {
      icon: Leaf,
      title: 'Natural Ingredients',
      description: 'Only the finest natural and organic ingredients, free from artificial additives'
    },
    {
      icon: Award,
      title: 'Veterinarian Approved',
      description: 'Formulated and recommended by veterinary nutrition experts'
    },
    {
      icon: Shield,
      title: 'Quality Guaranteed',
      description: 'Rigorous testing and quality control for your peace of mind'
    }
  ]

  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-sm tracking-[0.3em] text-muted-foreground uppercase mb-4">
            Our Promise
          </p>
          <h2 className="text-3xl md:text-4xl font-serif font-light text-foreground">
            Why Choose Us
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={feature.title}
                className="text-center space-y-4 animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary">
                  <Icon className="h-8 w-8" />
                </div>
                <h3 className="text-lg font-serif font-medium text-foreground">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}