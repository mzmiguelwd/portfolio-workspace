export const skills = [
  'frontend',
  'backend',
  'databases',
  'systemDesign',
  'testing',
  'devops',
  'infrastructure',
  'machineLearning',
  'product',
] as const;

export type Skill = (typeof skills)[number];
