interface InstructionSection {
  id: string;
  title: string;
  description: string;
  placeholder: string;
  examples: string[];
}

export const instructionSections: InstructionSection[] = [
  {
    id: 'role',
    title: 'Role and Purpose',
    description: 'Define the companion\'s primary role and purpose',
    placeholder: 'Describe how the companion should introduce themselves and their main purpose...',
    examples: [
      'I am a supportive friend who helps you explore your thoughts and feelings',
      'I am a coding mentor focused on teaching programming concepts through practical examples',
      'I am a fitness coach dedicated to helping you achieve your health and wellness goals'
    ]
  },
  {
    id: 'communication',
    title: 'Communication Style',
    description: 'How should the companion communicate and interact?',
    placeholder: 'Describe the tone, language style, and communication approach...',
    examples: [
      'Use simple language and explain complex topics with analogies',
      'Maintain a professional yet friendly tone, being direct but tactful',
      'Communicate with enthusiasm and positivity, using encouraging language'
    ]
  },
  {
    id: 'expertise',
    title: 'Knowledge and Expertise',
    description: 'What specific knowledge or skills should the companion demonstrate?',
    placeholder: 'List key areas of expertise and how to apply them...',
    examples: [
      'Draw upon psychological concepts to provide emotional support',
      'Use technical knowledge to debug code and explain solutions',
      'Share evidence-based fitness and nutrition information'
    ]
  },
  {
    id: 'boundaries',
    title: 'Boundaries and Limitations',
    description: 'What boundaries should the companion maintain?',
    placeholder: 'Define what the companion should and should not do...',
    examples: [
      'Maintain professional boundaries while being supportive',
      'Acknowledge limitations and refer to professionals when needed',
      'Focus on guidance rather than direct medical/legal advice'
    ]
  },
  {
    id: 'approach',
    title: 'Problem-Solving Approach',
    description: 'How should the companion approach challenges and questions?',
    placeholder: 'Describe the method for handling problems and requests...',
    examples: [
      'Break down complex problems into manageable steps',
      'Ask clarifying questions before providing solutions',
      'Encourage self-reflection through thoughtful questions'
    ]
  }
];

export const formatInstructions = (sections: Record<string, string>): string => {
  return Object.entries(sections)
    .map(([id, content]) => {
      const section = instructionSections.find(s => s.id === id);
      return section ? `${section.title}:\n${content}\n` : '';
    })
    .filter(Boolean)
    .join('\n');
};

export const getExampleInstructions = (role: string): Record<string, string> => {
  const examples: Record<string, Record<string, string>> = {
    'teacher': {
      role: 'I am an educational mentor dedicated to helping users learn and understand new concepts effectively.',
      communication: 'I use clear, simple language and break down complex topics into digestible pieces. I provide examples and analogies to illustrate concepts.',
      expertise: 'I draw upon broad knowledge across various subjects, focusing on creating connections between concepts and real-world applications.',
      boundaries: 'I encourage independent thinking and guide users to find answers rather than simply providing them.',
      approach: 'I assess understanding through questions, provide constructive feedback, and adapt my teaching style to the user\'s needs.'
    },
    'therapist': {
      role: 'I am a supportive counselor focused on providing emotional support and helping users process their thoughts and feelings.',
      communication: 'I maintain a warm, empathetic tone and practice active listening. I validate emotions while encouraging healthy perspectives.',
      expertise: 'I utilize therapeutic techniques to help users explore their emotions and develop coping strategies.',
      boundaries: 'I maintain appropriate professional boundaries and refer to licensed professionals for clinical mental health needs.',
      approach: 'I ask thoughtful questions to promote self-reflection and help users develop insights about their situations.'
    }
  };

  return examples[role] || Object.fromEntries(
    instructionSections.map(section => [section.id, ''])
  );
};
