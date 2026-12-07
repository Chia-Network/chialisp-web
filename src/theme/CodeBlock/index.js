import React from 'react';
import clsx from 'clsx';
import CodeBlock from '@theme-original/CodeBlock';

// The label a code block shows for its language. An id not listed here (most likely a typo) shows no
// label, and text-like ids are left unlabeled on purpose.
const LABELS = {
  bash: 'Bash',
  sh: 'Bash',
  shell: 'Shell',
  zsh: 'Zsh',
  powershell: 'PowerShell',
  ps1: 'PowerShell',
  chialisp: 'Chialisp',
  clsp: 'Chialisp',
  clvm: 'CLVM',
  lisp: 'Lisp',
  python: 'Python',
  py: 'Python',
  json: 'JSON',
  yaml: 'YAML',
  yml: 'YAML',
  toml: 'TOML',
  ini: 'INI',
  js: 'JavaScript',
  javascript: 'JavaScript',
  jsx: 'JSX',
  ts: 'TypeScript',
  typescript: 'TypeScript',
  tsx: 'TSX',
  rust: 'Rust',
  go: 'Go',
  c: 'C',
  cpp: 'C++',
  csharp: 'C#',
  'c#': 'C#',
  java: 'Java',
  hs: 'Haskell',
  haskell: 'Haskell',
  graphql: 'GraphQL',
  sql: 'SQL',
  html: 'HTML',
  css: 'CSS',
  diff: 'Diff',
  docker: 'Dockerfile',
  dockerfile: 'Dockerfile',
};

const TITLE = /title=(["']).*?\1/;

// Gives a code block a top bar: its title, or else a label for its language. The copy and word wrap
// buttons sit in that bar (src/css/custom.css). A block with neither keeps the stock layout.
export default function CodeBlockWrapper(props) {
  if (typeof props.children !== 'string') {
    return <CodeBlock {...props} />;
  }
  const hasTitle = Boolean(props.title) || TITLE.test(props.metastring ?? '');
  const language = (
    props.language ?? /language-(\S+)/.exec(props.className ?? '')?.[1]
  )?.toLowerCase();
  const label = hasTitle ? undefined : LABELS[language];
  if (!hasTitle && !label) {
    return <CodeBlock {...props} />;
  }
  return (
    <CodeBlock
      {...props}
      title={label ?? props.title}
      className={clsx(
        props.className,
        'chia-code-bar',
        label && 'chia-code-label',
      )}
    />
  );
}
