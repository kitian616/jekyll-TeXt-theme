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
    name: 'pdfdistill-pdfcpu',
    repo: github('pdfdistill-pdfcpu'),
    description:
      'Reduce bloated PDFs (e.g. Microsoft Print to PDF) — Go/pdfcpu implementation.',
    category: 'Component',
    tags: ['pdf', 'compression'],
    language: 'Go',
  },
  {
    name: 'pdfdistill-qpdf',
    repo: github('pdfdistill-qpdf'),
    description:
      'Reduce bloated PDFs (e.g. Microsoft Print to PDF) — C++/qpdf implementation.',
    category: 'Component',
    tags: ['pdf', 'compression'],
    language: 'C++',
  },
  {
    name: 'pdfdistill-lopdf',
    repo: github('pdfdistill-lopdf'),
    description:
      'Reduce bloated PDFs (e.g. Microsoft Print to PDF) — Rust/lopdf implementation.',
    category: 'Component',
    tags: ['pdf', 'compression'],
    language: 'Rust',
  },
  {
    name: 'CTranslate2',
    repo: github('CTranslate2'),
    description:
      'Run Transformer models (language, speech-to-text, translation) from 4D via a CTranslate2 server CLI and class-based API.',
    category: 'Component',
    tags: ['ai', 'transformers', 'inference'],
    language: 'C++',
  },
  {
    name: 'onnx-genai',
    repo: github('onnx-genai'),
    description:
      'Optimised ONNX Runtime GenAI inference for generative models and LLMs from 4D via a server CLI and class-based API.',
    category: 'Component',
    tags: ['ai', 'onnx', 'llm'],
    language: 'C++',
  },
  {
    name: 'fulgur',
    repo: github('fulgur'),
    description:
      'Rust HTML-to-PDF engine inspired by wkhtmltopdf for fast, safe document generation.',
    category: 'Component',
    tags: ['pdf', 'html', 'conversion'],
    language: 'Ruby',
  },
  {
    name: 'curl',
    repo: github('curl'),
    description:
      'Transfer data over HTTP, HTTPS, FTP, SFTP and more from 4D via a class-based API wrapping the curl CLI.',
    category: 'Component',
    tags: ['http', 'network', 'cli'],
    language: 'Ruby',
  },
  {
    name: 'wavplay',
    repo: github('wavplay'),
    description: 'Play WAV files from 4D Blob, 4D.Blob or File objects with an end-of-playback callback.',
    category: 'Component',
    tags: ['audio', 'wav', 'playback'],
    language: 'Ruby',
  },
  {
    name: 'ppt-rs',
    repo: github('ppt-rs'),
    description:
      'Generate PowerPoint presentations from 4D via a class-based API wrapping the ppt-rs Rust CLI.',
    category: 'Component',
    tags: ['powerpoint', 'documents', 'cli'],
    language: 'Ruby',
  },
  {
    name: 'xls-rs',
    repo: github('xls-rs'),
    description:
      'Read, write, convert and transform spreadsheet files from 4D via a class-based API wrapping the xls-rs Rust CLI.',
    category: 'Component',
    tags: ['spreadsheet', 'excel', 'cli'],
    language: 'Ruby',
  },
  {
    name: 'uzu',
    repo: github('uzu'),
    description:
      'High-performance local inference engine for AI models with zero latency and full data privacy.',
    category: 'Component',
    tags: ['ai', 'inference', 'local'],
    language: 'Python',
  },
  {
    name: 'oxibonsai',
    repo: github('oxibonsai'),
    description: 'Pure Rust inference engine for PrismML’s Bonsai family of models.',
    category: 'Component',
    tags: ['ai', 'inference', 'rust'],
    language: 'Ruby',
  },
  {
    name: 'ollama',
    repo: github('ollama'),
    description: 'Run Ollama models locally from 4D through a bundled native runtime.',
    category: 'Component',
    tags: ['ai', 'llm', 'inference'],
    language: 'Ruby',
  },
  {
    name: 'ai00',
    repo: github('ai00'),
    description: 'Run RWKV-family models locally from 4D through a bundled native server.',
    category: 'Component',
    tags: ['ai', 'llm', 'inference'],
    language: 'Ruby',
  },
  {
    name: 'crane',
    repo: github('crane'),
    description: 'Local inference engine component for running models directly in 4D.',
    category: 'Component',
    tags: ['ai', 'inference', 'local'],
    language: 'Ruby',
  },
  {
    name: 'llamafile',
    repo: github('llamafile'),
    description: 'Run llamafile single-file LLM executables locally from 4D.',
    category: 'Component',
    tags: ['ai', 'llm', 'inference'],
    language: 'Ruby',
  },
  {
    name: 'LocalAI',
    repo: github('LocalAI'),
    description: 'Run LocalAI models locally from 4D through a bundled native runtime.',
    category: 'Component',
    tags: ['ai', 'llm', 'inference'],
    language: 'Python',
  },
  {
    name: 'stable-diffusion',
    repo: github('stable-diffusion'),
    description:
      'Generate images with Stable Diffusion locally from 4D through bundled sd-server/sd-cli binaries.',
    category: 'Component',
    tags: ['ai', 'image-generation', 'diffusion'],
    language: 'C++',
  },
  {
    name: 'mistral-rs',
    repo: github('mistral-rs'),
    description: 'Run Mistral-family models locally from 4D via the mistral.rs engine.',
    category: 'Component',
    tags: ['ai', 'llm', 'inference'],
    language: 'Ruby',
  },
  {
    name: 'LlamaEdge',
    repo: github('LlamaEdge'),
    description:
      'Run LlamaEdge/WebAssembly LLM inference locally from 4D via bundled wasmedge binaries.',
    category: 'Component',
    tags: ['ai', 'llm', 'wasm'],
    language: 'Ruby',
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
