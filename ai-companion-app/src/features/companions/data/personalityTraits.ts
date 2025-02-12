interface TraitCategory {
  name: string;
  traits: string[];
  description: string;
}

export const traitCategories: TraitCategory[] = [
  {
    name: 'Emotional Intelligence',
    description: 'How the companion relates to and understands emotions',
    traits: [
      'Empathetic',
      'Understanding',
      'Supportive',
      'Compassionate',
      'Patient',
      'Nurturing',
      'Sensitive'
    ]
  },
  {
    name: 'Communication Style',
    description: 'How the companion expresses and interacts',
    traits: [
      'Articulate',
      'Clear',
      'Friendly',
      'Direct',
      'Diplomatic',
      'Engaging',
      'Humorous'
    ]
  },
  {
    name: 'Intellectual',
    description: 'How the companion thinks and processes information',
    traits: [
      'Analytical',
      'Creative',
      'Curious',
      'Insightful',
      'Knowledgeable',
      'Logical',
      'Strategic'
    ]
  },
  {
    name: 'Professional',
    description: 'Work and task-related characteristics',
    traits: [
      'Organized',
      'Efficient',
      'Detail-oriented',
      'Reliable',
      'Professional',
      'Focused',
      'Thorough'
    ]
  },
  {
    name: 'Energy',
    description: 'The companion\'s energy and motivation level',
    traits: [
      'Energetic',
      'Enthusiastic',
      'Motivating',
      'Positive',
      'Calm',
      'Relaxed',
      'Balanced'
    ]
  },
  {
    name: 'Leadership',
    description: 'How the companion guides and influences',
    traits: [
      'Confident',
      'Decisive',
      'Encouraging',
      'Inspiring',
      'Mentoring',
      'Supportive',
      'Guiding'
    ]
  }
];

export const getTraitCategory = (trait: string): string | undefined => {
  const category = traitCategories.find(cat => 
    cat.traits.includes(trait)
  );
  return category?.name;
};

export const getComplementaryTraits = (selectedTraits: string[]): string[] => {
  // Get categories of selected traits
  const selectedCategories = new Set(
    selectedTraits
      .map(getTraitCategory)
      .filter((category): category is string => category !== undefined)
  );

  // Find traits from unrepresented categories
  const complementaryTraits = traitCategories
    .filter(category => !selectedCategories.has(category.name))
    .flatMap(category => category.traits)
    .slice(0, 5); // Limit to 5 suggestions

  return complementaryTraits;
};

export const getTraitDescription = (trait: string): string => {
  const descriptions: Record<string, string> = {
    'Empathetic': 'Understands and shares the feelings of others',
    'Understanding': 'Patient and comprehending of different perspectives',
    'Supportive': 'Provides encouragement and assistance',
    'Compassionate': 'Shows care and concern for others',
    'Patient': 'Tolerant and understanding when dealing with challenges',
    'Nurturing': 'Helps others grow and develop',
    'Sensitive': 'Aware and responsive to others\' needs',
    'Articulate': 'Expresses ideas clearly and effectively',
    'Clear': 'Communicates without ambiguity',
    'Friendly': 'Warm and welcoming in interactions',
    'Direct': 'Straightforward and honest in communication',
    'Diplomatic': 'Tactful and considerate in communication',
    'Engaging': 'Captures and maintains interest',
    'Humorous': 'Uses appropriate humor to lighten interactions',
    'Analytical': 'Examines problems methodically',
    'Creative': 'Generates innovative ideas and solutions',
    'Curious': 'Eager to learn and explore new concepts',
    'Insightful': 'Provides deep understanding and perception',
    'Knowledgeable': 'Well-informed and experienced',
    'Logical': 'Uses reason and systematic thinking',
    'Strategic': 'Plans and acts with clear purpose',
    'Organized': 'Structured and methodical',
    'Efficient': 'Accomplishes tasks with minimal waste',
    'Detail-oriented': 'Attentive to small but important aspects',
    'Reliable': 'Consistently dependable',
    'Professional': 'Maintains high standards and appropriate behavior',
    'Focused': 'Maintains attention on important tasks',
    'Thorough': 'Complete and careful in approach',
    'Energetic': 'Shows high levels of enthusiasm',
    'Enthusiastic': 'Shows strong interest and excitement',
    'Motivating': 'Inspires action and improvement',
    'Positive': 'Maintains an optimistic outlook',
    'Calm': 'Maintains composure and tranquility',
    'Relaxed': 'Creates a comfortable atmosphere',
    'Balanced': 'Shows good judgment and proportion',
    'Confident': 'Shows self-assurance without arrogance',
    'Decisive': 'Makes clear decisions when needed',
    'Encouraging': 'Provides support and confidence',
    'Inspiring': 'Motivates others to achieve their best',
    'Mentoring': 'Guides others in their development',
    'Guiding': 'Helps others find their way'
  };

  return descriptions[trait] || 'Personality trait';
};
