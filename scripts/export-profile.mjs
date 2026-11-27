import { writeFileSync } from 'node:fs';
import { projects, checkedOn } from '../src/data/projects.js';
import { profile } from '../src/data/profile.js';
writeFileSync(new URL('./profile-data.json', import.meta.url), JSON.stringify({ profile, projects, checkedOn }, null, 2));
