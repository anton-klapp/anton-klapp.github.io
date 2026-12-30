import type { FigureName } from './figure';

// Every word on the front page is here.
export const site = {
  name: 'Anton Klapp',
  headline: 'Learning with AI',
  intro: 'Games, experiments and ideas, built with AI out of pure curiosity. Have a look around, and follow along as it grows.',
  figure: 'network' as FigureName,
  soon: 'Soon',
  missingFigure: 'marble' as FigureName,
  linkedin: 'https://www.linkedin.com/in/anton-klapp/',
  linkedinLabel: 'Let’s connect on LinkedIn',
};

// "About me": the dark section that ends the front page (first paragraph only), and a page of its own
export const about = {
  title: 'About me',
  text: [
    'I am a life science strategy consultant with a background in molecular medicine, and curious about where life science and AI meet.',
    'This is where I learn by building: games and ideas that make complex things easier to understand and more fun to explore.',
  ],
  lines: [
    { title: 'Life science strategy', label: 'Work' },
    { title: 'Molecular medicine', label: 'Background' },
    { title: 'AI and life science', label: 'Curiosity' },
  ],
};

// The areas, in the order they appear. The id is also the address: /games/
// `figure` is what the marbles build for it, from src/figure.ts.
export const areas: { id: string; name: string; text: string; figure: FigureName }[] = [
  { id: 'games', name: 'Games', text: 'Small games to play in the browser, built from the first idea to the last pixel with AI.', figure: 'pawn' },
  { id: 'learning', name: 'Learning', text: 'What if practising felt like playing? Ideas for making school subjects more fun.', figure: 'abacus' },
  { id: 'notes', name: 'Notes', text: 'What worked, what did not, and what to try next.', figure: 'page' },
  { id: 'life-science', name: 'Life science', text: 'A small side track into biology and health, made easier to grasp.', figure: 'helix' },
];
