import type { ImageMetadata } from 'astro';
import opening from './assets/images/opening.jpg';
import games from './assets/images/games.jpg';
import learning from './assets/images/learning.jpg';
import experiments from './assets/images/experiments.jpg';
import tools from './assets/images/tools.jpg';
import lifeScience from './assets/images/life-science.jpg';
import notes from './assets/images/notes.jpg';

// Every word on the front page is here.
export const site = {
  name: 'Anton Klapp',
  headline: 'Learning with AI',
  intro: 'A place for games, experiments and ideas, all built with AI to find out what it can do.',
  opening,
  soon: 'Soon',
  ending: 'More is on the way',
  endingText: 'New things are added as they are made.',
  linkedin: 'https://www.linkedin.com/in/anton-klapp/',
  linkedinLabel: 'Say hello on LinkedIn',
};

// The areas, in the order they appear. The id is also the address: /games/
export const areas: { id: string; name: string; text: string; image: ImageMetadata }[] = [
  { id: 'games', name: 'Games', text: 'Small games to play in the browser, built from the first idea to the last pixel with AI.', image: games },
  { id: 'learning', name: 'Learning', text: 'What if practising felt like playing? Ideas for making school subjects more fun.', image: learning },
  { id: 'experiments', name: 'Experiments', text: 'Quick tests of what AI can do, and what it cannot do yet.', image: experiments },
  { id: 'tools', name: 'Tools', text: 'Small, useful things that make everyday work a little easier.', image: tools },
  { id: 'life-science', name: 'Life science', text: 'Complex science, made easier to see, explore and understand.', image: lifeScience },
  { id: 'notes', name: 'Notes', text: 'What worked, what did not, and what to try next.', image: notes },
];
