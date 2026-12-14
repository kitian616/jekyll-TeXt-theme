export const categories = ['Plugin', 'Component', 'Webapp'] as const;

export type Category = (typeof categories)[number];

export interface Project {
  /** Display name. */
  name: string;
  /** Repository URL, or web app URL for Webapp entries. */
  repo: string;
  description: string;
  category: Category;
  tags: string[];
  language?: string;
  /** Slug of a matching file in src/content/notes. */
  note?: string;
  featured?: boolean;
  /**
   * Release tag whose Windows binaries (.4DX, and any .exe/.dll the plugin ships)
   * are Authenticode-signed and verified. Set it only after checking that release.
   */
  windowsSigned?: string;
}

const github = (name: string) => `https://github.com/miyako/${name}`;

export const projects: Project[] = [
  {
    name: '4d-plugin-CLD2',
    repo: github('4d-plugin-CLD2'),
    description: 'Detect the language of text with CLD2.',
    category: 'Plugin',
    tags: ['language', 'text', 'nlp'],
    language: 'Python',
    windowsSigned: 'v1.0.6',
  },
  {
    name: '4d-plugin-curl-v3',
    repo: github('4d-plugin-curl-v3'),
    description: 'Generic network client based on libcurl: HTTP, FTP, SMTP, IMAP and more from 4D.',
    category: 'Plugin',
    tags: ['network', 'http', 'curl'],
    language: 'C',
    windowsSigned: 'v4.9.14',
  },
  {
    name: 'docling-4d',
    repo: github('docling-4d'),
    description:
      'Offline component that converts PDF, Office, HTML, Markdown, images and audio to Markdown, JSON, RAG chunks or DCLX via docling.rs.',
    category: 'Component',
    tags: ['ai', 'documents', 'conversion'],
    language: 'Python',
  },
  {
    name: '4D Fix Finder',
    repo: 'https://miyako.github.io/bugs/',
    description: 'Check official evidence for 4D fixed bugs by ACI and release.',
    category: 'Webapp',
    tags: ['bugs', 'search', 'reference'],
  },
  {
    name: '4D Forum Tips',
    repo: 'https://miyako.github.io/4d-forum-insights/tips/?ui=en',
    description:
      'Answered questions and tips mined from the 4D forum, by area, with keyword and semantic search.',
    category: 'Webapp',
    tags: ['forum', 'search', 'knowledge-base'],
  },
  {
    name: 'Schema Orbit',
    repo: 'https://miyako.github.io/schema-explorer/',
    description: 'Explore a synthetic 4D commerce schema with an interactive WebGPU renderer.',
    category: 'Webapp',
    tags: ['database', 'schema', 'webgpu'],
  },
  {
    name: '4D Migration Atlas',
    repo: 'https://miyako.github.io/migration/',
    description:
      'A quick directory of 4D migration changes with concise multilingual summaries and source links.',
    category: 'Webapp',
    tags: ['migration', 'reference', 'i18n'],
  },
  {
    name: '4D Fixed Bugs',
    repo: 'https://miyako.github.io/4d-fixed-bugs/ja/',
    description:
      'Natural-language search for fixed 4D bugs in Japanese, with version, command, and ACI filters.',
    category: 'Webapp',
    tags: ['bugs', 'search'],
  },
  {
    name: 'Classic to OOP',
    repo: 'https://miyako.github.io/4d-classic-to-oop/ja/',
    description: 'Map 4D classic commands to their OOP and ORDA equivalents.',
    category: 'Webapp',
    tags: ['oop', 'reference'],
  },
  {
    name: '4WP Editor',
    repo: 'https://miyako.github.io/4d-ql/',
    description: 'Open and edit 4D Write Pro .4wp documents in the browser.',
    category: 'Webapp',
    tags: ['write-pro', 'editor'],
  },
];

export const projectCountByCategory = Object.fromEntries(
  categories.map((category) => [
    category,
    projects.filter((project) => project.category === category).length,
  ]),
) as Record<Category, number>;
