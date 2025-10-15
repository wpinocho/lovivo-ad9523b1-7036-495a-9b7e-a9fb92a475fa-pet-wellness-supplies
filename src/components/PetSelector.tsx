import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Dog, Cat } from 'lucide-react'

interface PetSelectorProps {
  onSelect?: (petType: string, age: string) => void
}

export const PetSelector = ({ onSelect }: PetSelectorProps) => {
  const [selectedPet, setSelectedPet] = useState<'dog' | 'cat' | null>(null)
  const [selectedAge, setSelectedAge] = useState<string | null>(null)

  const ageGroups = {
    dog: ['Puppy (0-1 year)', 'Adult (1-7 years)', 'Senior (7+ years)'],
    cat: ['Kitten (0-1 year)', 'Adult (1-7 years)', 'Senior (7+ years)']
  }

  const handlePetSelect = (pet: 'dog' | 'cat') => {
    setSelectedPet(pet)
    setSelectedAge(null)
  }

  const handleAgeSelect = (age: string) => {
    setSelectedAge(age)
    if (selectedPet && onSelect) {
      onSelect(selectedPet, age)
    }
  }

  return (
    <div className="w-full max-w-4xl mx-auto space-y-8">
      {/* Pet Type Selection */}
      <div>
        <h3 className="text-center text-lg font-medium text-muted-foreground mb-6 japanese-spacing">
          Select Your Pet
        </h3>
        <div className="grid grid-cols-2 gap-6">
          <Card
            className={`p-8 cursor-pointer transition-all duration-300 hover:shadow-lg ${
              selectedPet === 'dog' 
                ? 'border-primary border-2 bg-accent/30' 
                : 'border-border hover:border-primary/50'
            }`}
            onClick={() => handlePetSelect('dog')}
          >
            <div className="flex flex-col items-center space-y-4">
              <Dog className={`h-16 w-16 ${selectedPet === 'dog' ? 'text-primary' : 'text-muted-foreground'}`} />
              <span className="text-xl font-serif">Dog</span>
            </div>
          </Card>

          <Card
            className={`p-8 cursor-pointer transition-all duration-300 hover:shadow-lg ${
              selectedPet === 'cat' 
                ? 'border-primary border-2 bg-accent/30' 
                : 'border-border hover:border-primary/50'
            }`}
            onClick={() => handlePetSelect('cat')}
          >
            <div className="flex flex-col items-center space-y-4">
              <Cat className={`h-16 w-16 ${selectedPet === 'cat' ? 'text-primary' : 'text-muted-foreground'}`} />
              <span className="text-xl font-serif">Cat</span>
            </div>
          </Card>
        </div>
      </div>

      {/* Age Selection */}
      {selectedPet && (
        <div className="animate-fade-in">
          <h3 className="text-center text-lg font-medium text-muted-foreground mb-6 japanese-spacing">
            Select Age Group
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {ageGroups[selectedPet].map((age) => (
              <Button
                key={age}
                variant={selectedAge === age ? 'default' : 'outline'}
                className="h-auto py-4 text-base font-normal"
                onClick={() => handleAgeSelect(age)}
              >
                {age}
              </Button>
            ))}
          </div>
        </div>
      )}

      {/* Results Message */}
      {selectedPet && selectedAge && (
        <div className="text-center animate-fade-in">
          <p className="text-muted-foreground">
            Showing products for {selectedPet === 'dog' ? 'dogs' : 'cats'} • {selectedAge}
          </p>
        </div>
      )}
    </div>
  )
}