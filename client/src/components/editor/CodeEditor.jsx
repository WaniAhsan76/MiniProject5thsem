import React from 'react';
import Editor from '@monaco-editor/react';
import { useTheme } from '../../contexts/ThemeContext';

export const CodeEditor = ({
  language = 'python',
  value = '',
  onChange,
  onRun,
  onSubmit,
  isExecuting = false,
  readOnly = false,
  height = '500px'
}) => {
  const { theme } = useTheme();

  const getMonacoLanguage = (lang) => {
    switch (lang?.toLowerCase()) {
      case 'python':
      case 'python3':
        return 'python';
      case 'javascript':
        return 'javascript';
      case 'java':
        return 'java';
      case 'cpp':
      case 'c++':
        return 'cpp';
      default:
        return 'python';
    }
  };

  return (
    <div className="relative w-full h-full border border-slate-800 rounded-xl overflow-hidden bg-slate-900 shadow-xl flex flex-col">
      <div className="flex-1 w-full min-h-[300px]">
        <Editor
          height={height}
          language={getMonacoLanguage(language)}
          value={value}
          onChange={onChange}
          theme={theme === 'dark' ? 'vs-dark' : 'light'}
          options={{
            readOnly,
            fontSize: 14,
            minimap: { enabled: false },
            scrollBeyondLastLine: false,
            automaticLayout: true,
            tabSize: 4,
            wordWrap: 'on',
            lineNumbers: 'on',
            padding: { top: 12, bottom: 12 },
            fontFamily: "'Fira Code', 'JetBrains Mono', Menlo, Monaco, Consolas, monospace",
            formatOnType: true,
          }}
        />
      </div>
    </div>
  );
};
