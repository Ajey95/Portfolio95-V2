export const worldNames = {
  storybook: 'Storybook Realm', toonverse: 'Retro Toonverse', 'ai-lab': 'AI Explorer Lab',
  robotics: 'Robotics Garage', food: 'Food Universe', family: 'Family & Dogs Realm', projects: 'Projects HQ',
};

export const readingChapters = [
  { id: 'fantasy', name: 'Fantasy', title: 'A little room for impossible things.', color: '#593e42', symbol: 'sparkles', text: 'Fantasy makes space for the impossible: unfamiliar worlds, unusual rules and the feeling that an ordinary door could lead somewhere extraordinary.', note: 'The pleasure is in the possibility. A story can begin with a simple “what if?” and open into an entire world.' },
  { id: 'thriller', name: 'Thriller', title: 'One more clue. One more page.', color: '#344c45', symbol: 'key', text: 'A clue changes its meaning. A quiet detail suddenly matters. Thrillers make reading feel like following a thread, with a reason to keep turning the page.', note: 'Suspense is as much about the question as the answer. The small details are part of the journey.' },
  { id: 'adventure', name: 'Adventure', title: 'For the joy of setting out.', color: '#9b643c', symbol: 'compass', text: 'Adventure brings a new place, an unexpected turn and the possibility of finding something along the way. Curiosity is a good reason to begin.', note: 'A map is only a starting point. The story happens between the familiar place and the unknown one.' },
  { id: 'romance', name: 'Romance', title: 'The human part of the story.', color: '#854d54', symbol: 'heart', text: 'Romance makes room for connection, tenderness and the way people change one another. Not every story needs a grand world to feel important.', note: 'Sometimes the smallest gesture carries the most meaning. People are what make a story stay with us.' },
  { id: 'old-books', name: 'Old books', title: 'A little time between the covers.', color: '#68634a', symbol: 'book', text: 'Old books have their own atmosphere: cloth bindings, softened pages, ink and the sense of a story waiting patiently to be opened again.', note: 'This shelf represents reading interests, rather than a list of claimed favourite titles or authors.' },
  { id: 'telugu', name: 'Telugu roots', title: 'A language that feels like home.', color: '#67433d', symbol: 'feather', text: 'Telugu is part of my identity and creative interests. Making technical ideas accessible in Telugu connects that personal interest with the work I do.', note: 'My public profile records Telugu translation contributions to the Hugging Face Transformers course. The source is linked below.' },
];

export const animationFavorites = [
  ['My Hero Academia', 'Anime', ['Action', 'Adventure'], 'Growth, teamwork and the choices behind becoming a hero.'],
  ['Demon Slayer', 'Anime', ['Action', 'Adventure'], 'Family bonds and persistence inside a high-stakes adventure.'],
  ['Parasyte', 'Anime', ['Action'], 'Identity and humanity explored through unsettling science fiction.'],
  ['Dragon Ball Z', 'Anime', ['Action', 'Adventure'], 'Training, rivalry and the energy of a larger-than-life challenge.'],
  ['Ben 10', 'Adventure', ['Action'], 'An ordinary day opening into an extraordinary adventure.'],
  ['Doraemon', 'Classic cartoons', ['Comedy', 'Adventure'], 'Everyday problems, unlikely gadgets and a generous dose of imagination.'],
  ['Shinchan', 'Comedy', ['Classic cartoons'], 'Mischief and the comic possibilities of everyday family life.'],
  ['Jackie Chan Adventures', 'Adventure', ['Action'], 'Mystery, movement and a new discovery around the corner.'],
  ['Heidi', 'Classic cartoons', [], 'A gentler story about belonging, friendship and the natural world.'],
  ['Power Rangers', 'Action', ['Adventure'], 'Teamwork, transformation and the fun of a shared mission.'],
  ['Tom & Jerry', 'Classic cartoons', ['Comedy'], 'Visual timing and inventive physical comedy, often without a word.'],
  ['Scooby-Doo', 'Classic cartoons', ['Adventure', 'Comedy'], 'A mystery becomes a reason for a group of friends to explore together.'],
  ['Roll No. 21', 'Adventure', ['Comedy'], 'School-day energy mixed with imagination and adventure.'],
  ['Johnny Test', 'Comedy', ['Adventure'], 'An ordinary home becomes the starting point for improbable experiments.'],
  ['Popeye', 'Classic cartoons', ['Comedy', 'Action'], 'Bold shapes, expressive movement and classic cartoon timing.'],
  ['The Powerpuff Girls', 'Classic cartoons', ['Action', 'Comedy'], 'Big personalities and superhero stories with playful visual contrast.'],
  ['BaltiBoy', 'Classic cartoons', [], 'A place on the memory wall for animation rooted in familiar storytelling traditions.'],
  ['Balabharatham', 'Classic cartoons', [], 'A connection between animation, cultural stories and childhood memories.'],
  ['Cartoon Network era', 'Classic cartoons', ['Comedy'], 'The shared feeling of after-school television and one more episode.'],
  ['Disney-era animation', 'Classic cartoons', ['Adventure'], 'Expressive animation, imagined worlds and stories that travel across generations.'],
].map(([title, genre, tags, note], index) => ({ title, genre, tags: [genre, ...tags], note, index }));

export const animationFilters = ['All', 'Anime', 'Classic cartoons', 'Adventure', 'Comedy', 'Action'];

export const labFocus = [
  { title: 'Agents & tool use', text: 'Typed MCP tools, explicit approvals and workflows with inspectable boundaries.', evidence: 'immunograph' },
  { title: 'Language & voice', text: 'Transcription, private assistance and human-reviewed speech in a call prototype.', evidence: 'maatla' },
  { title: 'Evaluation & evidence', text: 'Separate live results, fixtures and synthetic outputs. Make artifacts traceable.', evidence: 'immunograph' },
  { title: 'Current learning focus', text: 'RAG, NLP/LLMs, machine learning and reliable deployment. Interests to keep exploring, rather than additional performance claims.', evidence: null },
];

export const roboticsRoadmap = [
  { title: 'Read the physical world', status: 'Prototype evidence', text: 'RFID input, an STM32 control loop and immediate LCD/buzzer feedback in TrolleyMakers.' },
  { title: 'Make the prototype robust', status: 'Next work', text: 'Tag handling, item removal, fault states and the planned weight-verification path.' },
  { title: 'Learn timing & actuation', status: 'Learning direction', text: 'Explore rhythm, actuator control and the relationship between software timing and physical motion.' },
  { title: 'Try a robot drummer', status: 'Future build idea', text: 'Start with one safely constrained actuator and a single pad. No completed robot or drumming proficiency is claimed.' },
];

export const personalValues = [
  { title: 'Be kind', text: 'Treat people and animals with patience and care.', icon: 'heart' },
  { title: 'Keep learning', text: 'Stay curious enough to ask another question.', icon: 'book' },
  { title: 'Help someone', text: 'Make a difficult idea a little easier to understand.', icon: 'hands' },
  { title: 'Make useful things', text: 'Let the work be helpful to the person using it.', icon: 'spark' },
];
