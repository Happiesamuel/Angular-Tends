// color.model.ts
export interface Color {
  classes: string; // Tailwind classes
}

// Export an array of colors
export const Colors: Color[] = [
  { classes: 'bg-blue-100/50 text-blue-600' },
  { classes: 'bg-green-100/50 text-green-600' },
  { classes: 'bg-yellow-100/50 text-yellow-600' },
  { classes: 'bg-purple-100/50 text-purple-600' },
  { classes: 'bg-pink-100/50 text-pink-600' },
  { classes: 'bg-red-100/50 text-red-600' },
];
