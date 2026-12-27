const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: '#4a90d9',
  JavaScript: '#e8cf4e',
  Python: '#5a8fc0',
  Java: '#c98138',
  'C#': '#4fa64a',
  'C++': '#ec6c95',
  C: '#8c96a3',
  Go: '#35b8d6',
  Rust: '#d99a78',
  Ruby: '#c24a4a',
  PHP: '#8088c4',
  HTML: '#e8683f',
  CSS: '#9065c9',
  SCSS: '#cc6f9b',
  Vue: '#4fbf8b',
  Svelte: '#ff6a3d',
  Shell: '#93d957',
  Kotlin: '#ab86f5',
  Swift: '#f0644a',
  Dart: '#2bb5ab',
  'Jupyter Notebook': '#dc7d35',
}

const DEFAULT_COLOR = '#8b9ab3'

export const NO_LANGUAGE = 'Sem linguagem'

export function getLanguageColor(language: string | null): string {
  return (language && LANGUAGE_COLORS[language]) || DEFAULT_COLOR
}
