export const channels = [
  { id: 'storybook', name: 'Storybook', title: 'Some worlds start with a page.', subtitle: 'Stories, imagination, and a little Telugu soul.', accent: '#e6be76', screen: '#303a24', mascot: 'book', description: 'Fantasy, thrillers, adventure and romance: different doors into the same curiosity. This is the softer, story-loving side of my world.', tags: ['Fantasy', 'Thrillers', 'Adventure', 'Romance', 'Telugu roots'] },
  { id: 'toonverse', name: 'Toonverse', title: 'Growing up. Never growing out.', subtitle: 'A channel for the cartoons that stay with you.', accent: '#eea67c', screen: '#422c33', mascot: 'retro', description: 'A little nostalgia, a lot of imagination. A shelf of the animated worlds I keep coming back to, from after-school cartoons to anime.', tags: ['All', 'Anime', 'After-school', 'Classic cartoons'] },
  { id: 'ai-lab', name: 'AI Lab', title: 'Big questions. Working code.', subtitle: 'Research tools, language, and useful intelligence.', accent: '#a2d7bc', screen: '#193e38', mascot: 'bot', description: 'The interesting part of an AI system is what happens around the model: inputs, permissions, tools, evidence and the person using it.', tags: ['Typed tools', 'Provenance', 'Human approval'] },
  { id: 'robotics', name: 'Robotics', title: 'Ideas, with a physical side.', subtitle: 'Wires, small machines, and a rhythm in the making.', accent: '#d1c1f1', screen: '#302e46', mascot: 'gear', description: 'I like the moment when software reaches the physical world. Today that includes an RFID cart prototype. A robot drummer belongs on the future-build list.', tags: ['Embedded systems', 'Hardware curiosity', 'Drumming aspirations'] },
  { id: 'food', name: 'Food', title: 'Good food. Better company.', subtitle: 'Sometimes curiosity belongs at the table.', accent: '#efbc80', screen: '#4a3322', mascot: 'snack', description: 'Food is one of my favourite ways to slow down, share a moment and enjoy being around people. No ranking needed. There is always room for another good conversation.', tags: ['Shared tables', 'Small joys', 'Curiosity'] },
  { id: 'family', name: 'Family & Dogs', title: 'The things that keep me grounded.', subtitle: 'Family, dogs, kindness. The important stuff.', accent: '#d5dba2', screen: '#333e30', mascot: 'paw', description: 'Behind the projects are the people and little companions who make life feel like home. I care about family, dogs, helping people and building things that are useful.', tags: ['Family', 'Dogs', 'Kindness', 'Useful things'] },
  { id: 'projects', name: 'Projects HQ', title: 'A few things I put into the world.', subtitle: 'The work, the reasoning, and the source.', accent: '#b0d6de', screen: '#243a40', mascot: 'bot', description: 'Explore the same projects as the professional view, with their architecture, implementation notes and honest limits.', tags: [] },
];

export const shows = [
  ['My Hero Academia', 'Anime'], ['Demon Slayer', 'Anime'], ['Parasyte', 'Anime'], ['Dragon Ball Z', 'Anime'],
  ['Ben 10', 'After-school'], ['Doraemon', 'After-school'], ['Shinchan', 'After-school'], ['Jackie Chan Adventures', 'After-school'],
  ['Heidi', 'Classic cartoons'], ['Power Rangers', 'After-school'], ['Tom & Jerry', 'Classic cartoons'], ['Scooby-Doo', 'Classic cartoons'],
  ['Roll No. 21', 'After-school'], ['Johnny Test', 'After-school'], ['Popeye', 'Classic cartoons'], ['The Powerpuff Girls', 'Classic cartoons'],
  ['BaltiBoy', 'After-school'], ['Balabharatham', 'After-school'],
];

export function randomOtherChannel(current, random = Math.random) {
  const alternatives = channels.filter(c => c.id !== current);
  return alternatives[Math.min(alternatives.length - 1, Math.floor(random() * alternatives.length))].id;
}
