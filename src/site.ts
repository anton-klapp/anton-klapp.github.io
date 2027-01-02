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

// "About me": the dark section that ends the front page, and a page of its own
export const about = {
  title: 'About me',
  text: [
    'Curiosity took me from molecular medicine into life science strategy, where I work as a consultant today. More recently, it has led me to AI, and to building things of my own.',
    'It began with a game for my fiancée, and the ideas have kept coming since. This is where I share them as they take shape.',
  ],
};

// The areas, in the order they appear. The id is also the address: /games/
// `figure` is what the marbles build for it, from src/figure.ts.
export const areas: { id: string; name: string; text: string; figure: FigureName }[] = [
  { id: 'games', name: 'Games', text: 'Small games to play in the browser, built from the first idea to the last pixel with AI.', figure: 'pawn' },
  { id: 'learning', name: 'Learning', text: 'What if practising felt like playing? Ideas for making school subjects more fun.', figure: 'abacus' },
  { id: 'life-science', name: 'Life science', text: 'A small side track into biology and health, made easier to grasp.', figure: 'helix' },
];
