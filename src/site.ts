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
    'I am a strategy consultant in life science, with a background in molecular medicine.',
    'What keeps me curious is where the field is heading, and what AI can make possible along the way.',
    'Here I follow whatever has caught my interest, and see how far AI can carry an idea from a first thought to something real.',
  ],
};

// The areas, in the order they appear. The id is also the address: /games/
// `figure` is what the marbles build for it, from src/figure.ts.
export const areas: { id: string; name: string; text: string; figure: FigureName }[] = [
  { id: 'games', name: 'Games', text: 'My own ideas and stories, turned into games by AI, which does all the coding and building.', figure: 'pawn' },
  { id: 'learning', name: 'Learning', text: 'What if practising felt like playing? Ideas for making school subjects more fun.', figure: 'book' },
  { id: 'life-science', name: 'Life science', text: 'A small side track into biology and health, made easier to grasp.', figure: 'helix' },
];
