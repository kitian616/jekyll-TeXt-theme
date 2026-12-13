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
    name: '4d-plugin-common-crypto',
    repo: github('4d-plugin-common-crypto'),
    description: 'Collection of common hash algorithms.',
    category: 'Plugin',
    tags: ['security', 'hashing'],
    language: 'C',
    featured: true,
  },
  {
    name: '4d-plugin-curl-v3',
    repo: github('4d-plugin-curl-v3'),
    description: 'Generic network client based on libcurl.',
    category: 'Plugin',
    tags: ['network', 'http'],
    language: 'C',
    featured: true,
  },
  {
    name: '4d-plugin-simple-sqlite-client',
    repo: github('4d-plugin-simple-sqlite-client'),
    description: 'Simple SQLite client using libsqlite3.',
    category: 'Plugin',
    tags: ['database', 'sqlite'],
    language: 'C',
    note: 'simple-sqlite-client',
    featured: true,
  },
  {
    name: '4d-plugin-opencv-qr',
    repo: github('4d-plugin-opencv-qr'),
    description: 'Decode QR codes with OpenCV.',
    category: 'Plugin',
    tags: ['barcode', 'computer-vision', 'image'],
    language: 'C++',
    featured: true,
  },
  {
    name: 'docling-4d',
    repo: github('docling-4d'),
    description:
      'Offline component that converts PDF, Office, HTML, Markdown, images and audio to Markdown, JSON, RAG chunks or DCLX via docling.rs.',
    category: 'Component',
    tags: ['ai', 'documents', 'conversion'],
    language: 'Python',
    featured: true,
  },
  {
    name: '4d-plugin-CLD2',
    repo: github('4d-plugin-CLD2'),
    description: 'Detect the language of text with CLD2.',
    category: 'Plugin',
    tags: ['language', 'text', 'nlp'],
    language: 'Python',
  },
  {
    name: '4d-plugin-gd-v3',
    repo: github('4d-plugin-gd-v3'),
    description: 'Process images using the GD graphics library.',
    category: 'Plugin',
    tags: ['image', 'graphics'],
    language: 'C',
    note: 'gd-v3',
  },
  {
    name: '4d-plugin-HL7',
    repo: github('4d-plugin-HL7'),
    description: 'HL7 parser.',
    category: 'Plugin',
    tags: ['healthcare', 'parsing'],
    language: 'C',
  },
  {
    name: '4d-plugin-imebra-v3',
    repo: github('4d-plugin-imebra-v3'),
    description: 'Read DICOM files.',
    category: 'Plugin',
    tags: ['dicom', 'image', 'medical'],
    language: 'C++',
  },
  {
    name: '4d-plugin-jwt',
    repo: github('4d-plugin-jwt'),
    description: 'Sign and verify JSON Web Tokens.',
    category: 'Plugin',
    tags: ['security', 'web'],
    language: 'C',
  },
  {
    name: '4d-plugin-notes',
    repo: github('4d-plugin-notes'),
    description: 'Interact with the Notes app on macOS.',
    category: 'Plugin',
    tags: ['macos', 'productivity'],
    language: 'C',
  },
  {
    name: '4d-plugin-opc',
    repo: github('4d-plugin-opc'),
    description: 'Read and write DOCX, XLSX and PPTX files.',
    category: 'Plugin',
    tags: ['office', 'documents'],
    language: 'C',
  },
  {
    name: '4d-plugin-pdf-kit',
    repo: github('4d-plugin-pdf-kit'),
    description: 'Basic PDF manipulation using PDFKit.',
    category: 'Plugin',
    tags: ['pdf', 'macos'],
    language: 'C',
  },
  {
    name: '4d-plugin-podofo',
    repo: github('4d-plugin-podofo'),
    description: 'PDF tools based on PoDoFo.',
    category: 'Plugin',
    tags: ['pdf'],
    language: 'C',
  },
  {
    name: '4d-plugin-poppler',
    repo: github('4d-plugin-poppler'),
    description: 'Extract text from PDF and convert PDF to SVG.',
    category: 'Plugin',
    tags: ['pdf', 'text'],
    language: 'C',
  },
  {
    name: '4d-plugin-qrencode-v2',
    repo: github('4d-plugin-qrencode-v2'),
    description: 'QR code generator based on libqrencode.',
    category: 'Plugin',
    tags: ['barcode', 'image'],
    language: 'C',
  },
  {
    name: '4d-plugin-sane',
    repo: github('4d-plugin-sane'),
    description: 'Scanner access via SANE for macOS.',
    category: 'Plugin',
    tags: ['scanner', 'macos'],
    language: 'C',
  },
  {
    name: '4d-plugin-screen-capture',
    repo: github('4d-plugin-screen-capture'),
    description: 'Capture the desktop or a specified window.',
    category: 'Plugin',
    tags: ['macos', 'image'],
    language: 'C',
  },
  {
    name: '4d-plugin-tab-ui',
    repo: github('4d-plugin-tab-ui'),
    description: 'Window tabbing API for macOS.',
    category: 'Plugin',
    tags: ['macos', 'ui'],
    language: 'C',
  },
  {
    name: '4d-plugin-tesseract-v2',
    repo: github('4d-plugin-tesseract-v2'),
    description: 'OCR with Tesseract 4.x.',
    category: 'Plugin',
    tags: ['ocr', 'image'],
    language: 'C',
  },
  {
    name: '4d-plugin-text-input-service-v2',
    repo: github('4d-plugin-text-input-service-v2'),
    description: 'Control the front-end text editor on macOS.',
    category: 'Plugin',
    tags: ['macos', 'input', 'i18n'],
    language: 'C',
  },
  {
    name: '4d-plugin-window-style',
    repo: github('4d-plugin-window-style'),
    description: 'Customise window appearance on macOS.',
    category: 'Plugin',
    tags: ['macos', 'ui'],
    language: 'C',
  },
  {
    name: '4d-plugin-workspace-services',
    repo: github('4d-plugin-workspace-services'),
    description: 'Functions from NSFileManager and NSWorkspace.',
    category: 'Plugin',
    tags: ['macos', 'files'],
    language: 'C',
  },
  {
    name: '4d-plugin-xmlsec',
    repo: github('4d-plugin-xmlsec'),
    description: 'XML signatures based on xmlsec.',
    category: 'Plugin',
    tags: ['security', 'xml'],
    language: 'C',
  },
  {
    name: '4d-plugin-zbar',
    repo: github('4d-plugin-zbar'),
    description: 'Barcode scanner based on zbar.',
    category: 'Plugin',
    tags: ['barcode', 'scanner'],
    language: 'C',
  },
  {
    name: '4d-plugin-zip',
    repo: github('4d-plugin-zip'),
    description: 'Zip and unzip archives.',
    category: 'Plugin',
    tags: ['files', 'compression'],
    language: 'C',
  },
  {
    name: '4d-component-csv',
    repo: github('4d-component-csv'),
    description: 'Import and export CSV.',
    category: 'Component',
    tags: ['csv', 'data'],
  },
  {
    name: '4d-component-pdftk',
    repo: github('4d-component-pdftk'),
    description: '4D component wrapping pdftk.',
    category: 'Component',
    tags: ['pdf'],
  },
  {
    name: '4d-component-sendmail',
    repo: github('4d-component-sendmail'),
    description: 'Send mail without using Internet Commands.',
    category: 'Component',
    tags: ['email'],
  },
  {
    name: '4d-component-wkhtmltopdf',
    repo: github('4d-component-wkhtmltopdf'),
    description: 'HTML to PDF with wkhtmltopdf.',
    category: 'Component',
    tags: ['pdf', 'html'],
    language: 'HTML',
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
    tags: ['bugs', 'search', 'japanese'],
  },
  {
    name: 'Classic to OOP',
    repo: 'https://miyako.github.io/4d-classic-to-oop/ja/',
    description: 'Map 4D classic commands to their OOP and ORDA equivalents.',
    category: 'Webapp',
    tags: ['oop', 'reference', 'japanese'],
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
