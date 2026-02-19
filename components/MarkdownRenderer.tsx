
import React from 'react';

export const MarkdownRenderer: React.FC<{ content: string }> = ({ content }) => {
  const renderLine = (line: string, index: number) => {
    if (line.startsWith('# ')) {
      return <h1 key={index} className="text-3xl font-bold text-emerald-400 mt-10 mb-6 font-mono border-b border-emerald-900/50 pb-2 uppercase tracking-tighter terminal-glow"># {line.slice(2)}</h1>;
    }
    if (line.startsWith('## ')) {
      return <h2 key={index} className="text-xl font-bold text-emerald-500 mt-8 mb-4 font-mono">## {line.slice(3)}</h2>;
    }
    if (line.startsWith('### ')) {
      return <h3 key={index} className="text-lg font-semibold text-emerald-600 mt-6 mb-2 font-mono">### {line.slice(4)}</h3>;
    }
    if (line.startsWith('- ')) {
      return <li key={index} className="ml-4 text-emerald-300/80 list-none mb-2 font-mono"><span className="text-emerald-500 mr-2">[+]</span>{line.slice(2)}</li>;
    }
    if (line.startsWith('> ')) {
      return <blockquote key={index} className="border-l-2 border-emerald-500 bg-emerald-500/5 p-4 my-6 font-mono text-emerald-400/80">REMARK: {line.slice(2)}</blockquote>;
    }
    if (line.trim().startsWith('```')) {
        return null;
    }
    if (line.trim() === '') return <div key={index} className="h-4" />;
    
    return <p key={index} className="text-emerald-100/70 leading-relaxed mb-4 font-mono text-sm">{line}</p>;
  };

  const lines = content.split('\n');

  return (
    <article className="max-w-none">
      {lines.map((line, i) => renderLine(line, i))}
    </article>
  );
};
