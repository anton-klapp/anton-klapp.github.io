import type { ImageMetadata } from 'astro';
import games from './assets/images/games.jpg';
import learning from './assets/images/learning.jpg';
import experiments from './assets/images/experiments.jpg';
import tools from './assets/images/tools.jpg';
import lifeScience from './assets/images/life-science.jpg';
import notes from './assets/images/notes.jpg';

export const site = {
  name: 'Anton Klapp',
  description: 'Games, experiments and other work by Anton Klapp.',
  soon: 'Soon',
  linkedin: 'https://www.linkedin.com/in/anton-klapp/',
};

// The list on the front page, in this order. The id is also the address: /games/
export const areas: { id: string; name: string; image: ImageMetadata }[] = [
  { id: 'games', name: 'Games', image: games },
  { id: 'learning', name: 'Learning', image: learning },
  { id: 'experiments', name: 'Experiments', image: experiments },
  { id: 'tools', name: 'Tools', image: tools },
  { id: 'life-science', name: 'Life science', image: lifeScience },
  { id: 'notes', name: 'Notes', image: notes },
];
