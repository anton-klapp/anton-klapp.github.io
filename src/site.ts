import type { FigureName } from './figure';

// Every word on the front page is here.
export const site = {
  name: 'Anton Klapp',
  headline: 'Learning with AI',
  intro: 'A place for games, experiments and ideas, all built with AI to find out what it can do.',
  figure: 'network' as FigureName,
  soon: 'Soon',
  ending: 'More is on the way',
  endingFigure: 'marble' as FigureName,
  endingText: 'New things are added as they are made.',
  linkedin: 'https://www.linkedin.com/in/anton-klapp/',
  linkedinLabel: 'Say hello on LinkedIn',
};

// The page behind "About me" in the menu
export const about = {
  title: 'About me',
  figure: 'network' as FigureName,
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
