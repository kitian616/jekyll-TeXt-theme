export const categories = ['Plugin', 'Component', 'Webapp', 'Extension'] as const;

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
    name: 'Base64',
    repo: github('4d-plugin-base64'),
    description: 'Convert BLOBs to text as hex or Base64 from 4D.',
    category: 'Plugin',
    tags: ['base64', 'hex'],
    language: 'C',
  },
  {
    name: 'CLD2',
    repo: github('4d-plugin-CLD2'),
    description: 'Detect the language of text with CLD2.',
    category: 'Plugin',
    tags: ['language', 'text'],
    language: 'Python',
  },
  {
    name: 'cURL',
    repo: github('4d-plugin-curl-v3'),
    description: 'Generic network client based on libcurl: HTTP, FTP, SMTP, IMAP and more from 4D.',
    category: 'Plugin',
    tags: ['network', 'http', 'ftp', 'curl'],
    language: 'C',
  },
  {
    name: 'Extract',
    repo: github('4d-plugin-extract'),
    description:
      'Extract text from Office, PDF, mail, HTML and Markdown documents and split it into token-exact chunks for embeddings.',
    category: 'Plugin',
    tags: ['documents', 'embeddings', 'text'],
    language: 'C++',
  },
  {
    name: 'Factur-X QPDF',
    repo: github('4d-plugin-factur-x-QPDF'),
    description: 'Embed Factur-X / ZUGFeRD invoice XML and attachments into PDF/A-3 documents with qpdf.',
    category: 'Plugin',
    tags: ['pdf', 'invoice', 'factur-x'],
    language: 'C++',
  },
  {
    name: 'GS',
    repo: github('4d-plugin-gs'),
    description: 'Ghostscript from 4D: render, convert and process PDF and PostScript.',
    category: 'Plugin',
    tags: ['pdf', 'postscript', 'ghostscript'],
    language: 'C++',
  },
  {
    name: 'Haru',
    repo: github('4d-plugin-haru'),
    description: 'Generate PDF documents from 4D with libharu.',
    category: 'Plugin',
    tags: ['pdf', 'libharu'],
    language: 'C++',
  },
  {
    name: 'HTML to MD',
    repo: github('4d-plugin-HTML2MD'),
    description: 'Convert HTML to Markdown from 4D.',
    category: 'Plugin',
    tags: ['html', 'markdown'],
    language: 'C',
  },
  {
    name: 'ImageMagick',
    repo: github('4d-plugin-imagemagick-v2'),
    description: 'Read, convert, transform and write images from 4D with ImageMagick 7.',
    category: 'Plugin',
    tags: ['images', 'imagemagick', 'pdf'],
    language: 'C++',
  },
  {
    name: 'IO',
    repo: github('4d-plugin-io'),
    description: 'Byte-level file I/O from 4D: fopen, fread, fwrite and seek on BLOBs, replacing the deprecated Pack commands.',
    category: 'Plugin',
    tags: ['file', 'io'],
    language: 'C++',
  },
  {
    name: 'MIDI',
    repo: github('4d-plugin-midi'),
    description: 'Play MIDI files from 4D with a bundled TiMidity++ player.',
    category: 'Plugin',
    tags: ['midi', 'audio'],
    language: 'C++',
  },
  {
    name: 'OTP',
    repo: github('4d-plugin-OTP'),
    description: 'One-time passwords (HOTP and TOTP) for 4D.',
    category: 'Plugin',
    tags: ['otp', 'totp', 'hotp'],
    language: 'C',
  },
  {
    name: 'PDF Metadata',
    repo: github('4d-plugin-pdf-metadata'),
    description: 'Read PDF metadata, permissions, encryption and page count from 4D with PDFio.',
    category: 'Plugin',
    tags: ['pdf', 'metadata', 'pdfio'],
    language: 'C++',
  },
  {
    name: 'Speech Synthesizer',
    repo: github('4d-plugin-speech-synthesizer'),
    description: 'Text-to-speech from 4D with the native speech synthesizer on macOS and Windows.',
    category: 'Plugin',
    tags: ['speech', 'tts', 'audio'],
    language: 'C++',
  },
  {
    name: 'Splitter',
    repo: github('4d-plugin-splitter'),
    description:
      'Native text splitting for 4D: literal separators, bounded ICU regular expressions and grapheme clusters.',
    category: 'Plugin',
    tags: ['text', 'split', 'icu'],
    language: 'C++',
  },
  {
    name: 'SVG Converter',
    repo: github('4d-plugin-svg-converter'),
    description: 'Convert SVG to PDF, PNG and other formats from 4D with librsvg.',
    category: 'Plugin',
    tags: ['svg', 'pdf', 'librsvg'],
    language: 'C++',
  },
  {
    name: 'SVG Converter Light',
    repo: github('4d-plugin-svg-converter-light'),
    description: 'Convert SVG to PDF and images from 4D with cairo.',
    category: 'Plugin',
    tags: ['svg', 'pdf', 'cairo'],
    language: 'C++',
  },
  {
    name: 'Unicode Normalize',
    repo: github('4d-plugin-unicode-normalize'),
    description: 'Unicode normalization (NFC, NFD, NFKC, NFKD) for 4D text.',
    category: 'Plugin',
    tags: ['unicode', 'text', 'normalization'],
    language: 'C',
  },
  {
    name: 'Vosk',
    repo: github('4d-plugin-vosk'),
    description: 'Offline speech recognition with Vosk from 4D.',
    category: 'Plugin',
    tags: ['speech', 'recognition', 'vosk'],
    language: 'C++',
  },
  {
    name: '4D Chart',
    repo: github('4d-plugin-4D-Chart'),
    description:
      'Cross-platform replacement for the classic 4D Chart plugin: all 115 CT commands and 14 chart types, with Skia rendering and offscreen export to PNG, JPEG, PDF and SVG.',
    category: 'Plugin',
    tags: ['chart', 'skia', 'pdf'],
    language: 'C++',
  },
  {
    name: '4D for OCI',
    repo: github('4d-plugin-4D-for-OCI'),
    description: '4D for OCI clone',
    category: 'Plugin',
    tags: ['oci'],
    language: 'C',
  },
  {
    name: 'XSLT',
    repo: github('4d-plugin-xslt-v2'),
    description: 'XSLT based on libxml',
    category: 'Plugin',
    tags: ['xml', 'xslt'],
    language: 'C',
  },  
  {
    name: 'Docling 4D',
    repo: github('docling-4d'),
    description:
      'Offline component that converts PDF, Office, HTML, Markdown, images and audio to Markdown, JSON, RAG chunks or DCLX via docling.rs.',
    category: 'Component',
    tags: ['ai', 'documents', 'conversion'],
    language: 'Python',
  },
  {
    name: 'Shadow',
    repo: github('shadow'),
    description: 'Generate shadow effect for image',
    category: 'Component',
    tags: ['shadow'],
    language: 'Rust',
  },
  {
    name: 'Mesh',
    repo: github('mesh'),
    description: 'Render deterministic PNG thumbnails of STL and PLY 3D models from 4D with a bundled Rust CLI.',
    category: 'Component',
    tags: ['3d', 'stl', 'ply', 'thumbnail'],
    language: 'Rust',
  },
  {
    name: 'Hash',
    repo: github('hash'),
    description:
      'Streaming SHA-256 file hashes for 4D through a bundled, signed Go helper; file contents never pass through 4D memory.',
    category: 'Component',
    tags: ['sha-256', 'hash'],
    language: 'Go',
  },
  {
    name: 'Llama.cpp',
    repo: github('llama-cpp'),
    description:
      'Llama.cpp is an open-source C/C++ library and CLI tool for running large language models (LLMs) locally on consumer hardware.',
    category: 'Component',
    tags: ['4d-llm', 'llama-cpp'],
    language: 'C',
  },
  {
    name: 'CardDAV',
    repo: github('CardDAV'),
    description: 'CardDAV contact integration for 4D, powered by a bundled Go executable',
    category: 'Component',
    tags: ['carddav'],
    language: 'Go',
  },
  {
    name: 'Draft Email',
    repo: github('DraftEmail'),
    description: 'Interactive plain-text email composition with attachments using Apple Mail and Windows Simple MAPI',
    category: 'Component',
    tags: ['draftemail'],
    language: 'Python',
  },
  {
    name: 'CMYK',
    repo: github('CMYK'),
    description: 'ICC-managed RGB/CMYK image conversion for JPEG, PNG and TIFF with Little CMS, powered by a bundled C++ executable',
    category: 'Component',
    tags: ['image', 'color', 'icc', 'cmyk'],
    language: 'C++',
  },
  {
    name: 'Date Time',
    repo: github('DateTime'),
    description: 'Strict RFC 3339 instant to IANA time zone conversion, single or batched, powered by a bundled C++ executable with statically linked ICU',
    category: 'Component',
    tags: ['date', 'time', 'timezone', 'icu'],
    language: 'C++',
  },
  {
    name: 'Text to SVG',
    repo: github('Text-to-SVG'),
    description:
      'Convert text in a TrueType/OpenType font to standalone SVG outline paths, shaped with HarfBuzz and FreeType.',
    category: 'Component',
    tags: ['svg', 'fonts', 'text'],
    language: 'C++',
  },
  {
    name: 'MLLP',
    repo: github('MLLP'),
    description:
      'MLLP client and server for exchanging HL7 v2 messages over TCP/TLS, powered by a bundled Go executable with an NDJSON host protocol.',
    category: 'Component',
    tags: ['hl7', 'mllp', 'healthcare'],
    language: 'Go',
  },
  {
    name: 'Spooler Monitor',
    repo: github('spooler-monitor'),
    description:
      'Read local printer queue status and explicitly pause or resume queue processing on macOS (CUPS) and Windows (Winspool) from 4D.',
    category: 'Component',
    tags: ['printing', 'spooler', 'cups'],
    language: 'C++',
  },
  {
    name: 'LDAP',
    repo: github('ldap'),
    description:
      '4D component for LDAP and Active Directory, with drop-in replacements for the built-in LDAP commands (backed by miyako/ldap-cli)',
    category: 'Component',
    tags: ['ldap'],
    language: 'Python',
  },
  {
    name: 'OpenID',
    repo: github('openid'),
    description:
      '4D component wrapping oidc-cli for asynchronous desktop OpenID Connect authentication',
    category: 'Component',
    tags: ['openid'],
    language: 'Python',
  },
  {
    name: 'Serial Port',
    repo: github('SerialPort'),
    description: 'Asynchronous multi-port serial communication for 4D using a CLI-backed component',
    category: 'Component',
    tags: ['serial-port', 'rs-232'],
    language: 'C++',
  },
  {
    name: 'Dashboard',
    repo: github('dashboard'),
    description: 'Read-only web dashboard for 4D 21 LTS applications, powered by a Go CLI',
    category: 'Component',
    tags: ['dashboard'],
    language: 'Python',
  },
  {
    name: 'OpenAPI',
    repo: github('OpenAPI'),
    description:
      'OpenAPI 3.1 generator, validator, client model exporter, mock server and Scalar UI docs server for 4D.',
    category: 'Component',
    tags: ['openapi', 'rest', 'scalar'],
    language: 'Go',
  },
  {
    name: 'Overlay',
    repo: github('Overlay'),
    description: 'Native transparent image overlays for 4D on macOS and Windows',
    category: 'Component',
    tags: ['overlay'],
    language: 'C++',
  },
  {
    name: 'Display Scale',
    repo: github('DisplayScale'),
    description: 'Read the effective per-monitor display scaling on Windows and macOS from 4D, via a bundled C++ CLI.',
    category: 'Component',
    tags: ['display', 'dpi', 'scaling'],
    language: 'C++',
  },
  {
    name: 'Quickdraw',
    repo: github('quickdraw'),
    description: '4D component wrapping quickdraw-cli release assets',
    category: 'Component',
    tags: ['quickdraw'],
    language: 'Python',
  },
  {
    name: 'Tabularis 4D',
    repo: github('tabularis-4d'),
    description:
      'Tabularis database driver for 4D, with a component that serves the catalog, browsing and row editing through ORDA alongside the 4D SQL server.',
    category: 'Component',
    tags: ['database', 'sql', 'orda'],
    language: 'Go',
  },
  {
    name: 'PHP',
    repo: github('php'),
    description:
      'Run PHP 8 from 4D as a one-shot CLI, FastCGI server or interactive worker, with signed universal macOS and Windows x64 runtimes.',
    category: 'Component',
    tags: ['php', 'fastcgi', 'cli'],
    language: 'C',
  },
  {
    name: 'WebP',
    repo: github('webp'),
    description:
      'Convert images to and from WebP from 4D (WebP, PNG, JPEG, GIF, TIFF, BMP), keeping frames, pages, alpha and metadata, with a bundled signed Rust CLI.',
    category: 'Component',
    tags: ['webp', 'image', 'conversion'],
    language: 'Rust',
  },
  {
    name: 'Transcribepsy2',
    repo: github('Transcribepsy2'),
    description:
      'On-device, continuous speech-to-text for 4D via a bundled transcribepsy2-cli (Parakeet/GGUF), streaming transcript events as NDJSON.',
    category: 'Component',
    tags: ['speech', 'transcription', 'stt'],
    language: 'C++',
  },
  {
    name: 'Phonon',
    repo: github('Phonon'),
    description:
      'Local text-to-speech for 4D with a bundled Rust phonon-tts executable (Phonon 31m English, ptts runtime); writes WAV and plays on a chosen output device.',
    category: 'Component',
    tags: ['speech', 'tts', 'audio'],
    language: 'Rust',
  },
  {
    name: 'Chatterbox',
    repo: github('Chatterbox'),
    description:
      'English text-to-speech for 4D with Chatterbox Turbo and zero-shot voice cloning from a short reference recording, via a bundled Rust executable.',
    category: 'Component',
    tags: ['speech', 'tts', 'cloning'],
    language: 'Rust',
  },
  {
    name: 'MOSS TTS',
    repo: github('MOSS-TTS'),
    description:
      'Local multilingual text-to-speech for 4D with the MOSS-TTS-Nano-100M ONNX models, 18 built-in voices and enrolled voice profiles, via a bundled Rust CLI.',
    category: 'Component',
    tags: ['speech', 'tts', 'audio'],
    language: 'Rust',
  },
  {
    name: 'PDFDistill pdfcpu',
    repo: github('pdfdistill-pdfcpu'),
    description:
      'Reduce bloated PDFs (e.g. Microsoft Print to PDF) with a bundled Go/pdfcpu helper.',
    category: 'Component',
    tags: ['pdf', 'compression'],
    language: 'Go',
  },
  {
    name: 'PDFDistill qpdf',
    repo: github('pdfdistill-qpdf'),
    description:
      'Reduce bloated PDFs (e.g. Microsoft Print to PDF) with a bundled C++/qpdf helper.',
    category: 'Component',
    tags: ['pdf', 'compression'],
    language: 'C++',
  },
  {
    name: 'PDFDistill lopdf',
    repo: github('pdfdistill-lopdf'),
    description:
      'Reduce bloated PDFs (e.g. Microsoft Print to PDF) with a bundled Rust/lopdf helper.',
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
    name: 'ONNX GenAI',
    repo: github('onnx-genai'),
    description:
      'Optimised ONNX Runtime GenAI inference for generative models and LLMs from 4D via a server CLI and class-based API.',
    category: 'Component',
    tags: ['ai', 'onnx', 'llm'],
    language: 'C++',
  },
  {
    name: 'Fulgur',
    repo: github('fulgur'),
    description:
      'Rust HTML-to-PDF engine inspired by wkhtmltopdf for fast, safe document generation.',
    category: 'Component',
    tags: ['pdf', 'html', 'conversion'],
    language: 'Rust',
  },
  {
    name: 'cURL',
    repo: github('curl'),
    description:
      'Transfer data over HTTP, HTTPS, FTP, SFTP and more from 4D via a class-based API wrapping the curl CLI.',
    category: 'Component',
    tags: ['http', 'network', 'cli'],
    language: 'C',
  },
  {
    name: 'wavplay',
    repo: github('wavplay'),
    description:
      'Play WAV files from 4D Blob, 4D.Blob or File objects with an end-of-playback callback.',
    category: 'Component',
    tags: ['audio', 'wav', 'playback'],
  },
  {
    name: 'ppt-rs',
    repo: github('ppt-rs'),
    description:
      'Generate PowerPoint presentations from 4D via a class-based API wrapping the ppt-rs Rust CLI.',
    category: 'Component',
    tags: ['powerpoint', 'documents', 'cli'],
    language: 'Rust',
  },
  {
    name: 'xls-rs',
    repo: github('xls-rs'),
    description:
      'Read, write, convert and transform spreadsheet files from 4D via a class-based API wrapping the xls-rs Rust CLI.',
    category: 'Component',
    tags: ['spreadsheet', 'excel', 'cli'],
    language: 'Rust',
  },
  {
    name: 'Uzu',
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
    language: 'Rust',
  },
  {
    name: 'Ollama',
    repo: github('ollama'),
    description: 'Run Ollama models locally from 4D through a bundled native runtime.',
    category: 'Component',
    tags: ['ai', 'llm', 'inference'],
    language: 'Go',
  },
  {
    name: 'ai00',
    repo: github('ai00'),
    description: 'Run RWKV-family models locally from 4D through a bundled native server.',
    category: 'Component',
    tags: ['ai', 'llm', 'inference'],
    language: 'C++',
  },
  {
    name: 'Crane',
    repo: github('crane'),
    description:
      'Local inference engine for running models directly in 4D via a bundled native CLI.',
    category: 'Component',
    tags: ['ai', 'inference', 'local'],
    language: 'C',
  },
  {
    name: 'llamafile',
    repo: github('llamafile'),
    description: 'Run llamafile single-file LLM executables locally from 4D.',
    category: 'Component',
    tags: ['ai', 'llm', 'inference'],
    language: 'C',
  },
  {
    name: 'LocalAI',
    repo: github('LocalAI'),
    description: 'Run LocalAI models locally from 4D through a bundled native runtime.',
    category: 'Component',
    tags: ['ai', 'llm', 'inference'],
    language: 'Go',
  },
  {
    name: 'Stable Diffusion',
    repo: github('stable-diffusion'),
    description:
      'Generate images with Stable Diffusion locally from 4D through bundled sd-server/sd-cli binaries.',
    category: 'Component',
    tags: ['ai', 'image-generation', 'diffusion'],
    language: 'C++',
  },
  {
    name: 'mistral.rs',
    repo: github('mistral-rs'),
    description: 'Run Mistral-family models locally from 4D via the mistral.rs engine.',
    category: 'Component',
    tags: ['ai', 'llm', 'inference'],
    language: 'Rust',
  },
  {
    name: 'LlamaEdge',
    repo: github('LlamaEdge'),
    description:
      'Run LlamaEdge/WebAssembly LLM inference locally from 4D via bundled wasmedge binaries.',
    category: 'Component',
    tags: ['ai', 'llm', 'wasm'],
    language: 'C++',
  },
  {
    name: 'Unlimited SVG',
    repo: github('Unlimited-SVG'),
    description:
      'Turn PNG, JPEG and WebP images into complete, editable SVG documents with Baidu’s Unlimited-SVG model, powered by a bundled llama.cpp multimodal CLI.',
    category: 'Component',
    tags: ['svg', 'image', 'ai'],
    language: 'C++',
  },
  {
    name: 'PDF Printer Control',
    repo: github('4d-pdf-printer-control'),
    description:
      'Print PDFs from 4D with 4D’s Generic PDF driver on macOS and the Generic Print to PDF (Silent) virtual printer on Windows, via a bundled Rust helper.',
    category: 'Component',
    tags: ['pdf', 'printing', 'printer'],
    language: 'Rust',
  },
  {
    name: 'Pocket TTS',
    repo: github('Pocket-TTS'),
    description:
      'Local, multilingual text-to-speech for 4D with Kyutai’s Pocket TTS runtime as a bundled executable: write WAV files, play through the native audio device, and clone voices.',
    category: 'Component',
    tags: ['speech', 'tts', 'audio'],
    language: 'Rust',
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
    name: '4D Schema Explorer',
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
    name: '4D Classic to OOP',
    repo: 'https://miyako.github.io/4d-classic-to-oop/ja/',
    description: 'Map 4D classic commands to their OOP and ORDA equivalents.',
    category: 'Webapp',
    tags: ['oop', 'reference'],
  },
  {
    name: '4D Write Pro Editor',
    repo: 'https://miyako.github.io/4d-ql/',
    description: 'Open and edit 4D Write Pro .4wp documents in the browser.',
    category: 'Webapp',
    tags: ['write-pro', 'editor'],
  },
  {
    name: '4D PDF Printer',
    repo: github('4d-pdf-printer'),
    description:
      'Windows PDF virtual printer feasibility study with isolated libgxps/Cairo conversion for 4D.',
    category: 'Extension',
    tags: ['pdf', 'printer', 'windows'],
    language: 'PowerShell',
  },
  {
    name: '4D for Zed',
    repo: github('language-4dm-zed'),
    description:
      '4D language support for Zed: tree-sitter highlighting and LSP via tool4d.',
    category: 'Extension',
    tags: ['syntax', 'highlighting', 'zed', 'lsp'],
    language: 'Rust',
  },
  {
    name: '4D for VS Code',
    repo: github('language-4dm-vscode'),
    description:
      'VS Code syntax highlighting extension for 4D (.4dm/.c4d), based on 4D.tmbundle.',
    category: 'Extension',
    tags: ['syntax', 'highlighting', 'vscode'],
  },
  {
    name: '4D for TextMate 2',
    repo: github('4D.tmbundle'),
    description: 'TextMate 2 bundle with 4D syntax highlighting for .4dm files.',
    category: 'Extension',
    tags: ['syntax', 'highlighting', 'textmate'],
  },
  {
    name: '4D for Nova',
    repo: github('language-4dm-nova'),
    description:
      '4D syntax highlighting, structure folding and symbols for Nova, built on tree-sitter-fourd.',
    category: 'Extension',
    tags: ['syntax', 'highlighting', 'nova'],
    language: 'Rust',
  },
];

export const projectCountByCategory = Object.fromEntries(
  categories.map((category) => [
    category,
    projects.filter((project) => project.category === category).length,
  ]),
) as Record<Category, number>;
