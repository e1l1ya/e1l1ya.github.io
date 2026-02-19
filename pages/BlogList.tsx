
import React, { useState, useMemo, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { BLOG_POSTS } from '../data/content';

export const BlogList: React.FC = () => {
  const location = useLocation();
  const [selectedTag, setSelectedTag] = useState<string>('All');

  useEffect(() => {
    // If we came from Home with a filter state, apply it
    if (location.state && (location.state as any).filter) {
      setSelectedTag((location.state as any).filter);
    }
  }, [location.state]);

  const allTags = useMemo(() => {
    const tagsSet = new Set<string>();
    BLOG_POSTS.forEach(post => post.tags.forEach(tag => tagsSet.add(tag)));
    return ['All', ...Array.from(tagsSet)].sort();
  }, []);

  const filteredPosts = useMemo(() => {
    if (selectedTag === 'All') return BLOG_POSTS;
    return BLOG_POSTS.filter(post => post.tags.includes(selectedTag));
  }, [selectedTag]);

  return (
    <div className="space-y-12">
      <div className="border-b border-emerald-900/30 pb-12">
        <h1 className="text-4xl font-bold text-white mb-4 font-mono uppercase tracking-tighter">EXPL_DB.BIN</h1>
        <div className="flex flex-wrap gap-3 mt-8">
          {allTags.map(tag => (
            <button
              key={tag}
              onClick={() => setSelectedTag(tag)}
              className={`px-3 py-1 font-mono text-xs border transition-all ${
                selectedTag === tag
                  ? 'bg-emerald-600 text-black border-emerald-600'
                  : 'bg-transparent text-emerald-900 border-emerald-900 hover:text-emerald-500 hover:border-emerald-500'
              }`}
            >
              {tag.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-6">
        {filteredPosts.map(post => (
          <a 
            key={post.id} 
            href={post.mediumUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group block p-6 hacker-border bg-zinc-950/50 hover:bg-emerald-500/5 transition-all"
          >
            <div className="flex flex-col md:flex-row md:items-center gap-8">
              <div className="hidden md:block w-32 h-24 bg-zinc-900 overflow-hidden hacker-border p-1">
                <img src={post.coverImage} className="w-full h-full object-cover grayscale opacity-50 group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-700" alt="" />
              </div>
              <div className="flex-1 space-y-3">
                <div className="flex items-center space-x-4 text-[10px] font-mono text-emerald-800">
                  <span>DATE: {post.date}</span>
                </div>
                <h2 className="text-xl font-bold text-white font-mono group-hover:text-emerald-400 transition-colors">
                  {post.title.toUpperCase()}
                </h2>
                <p className="text-emerald-200/40 text-sm font-mono line-clamp-2">
                  {post.excerpt}
                </p>
                <div className="flex space-x-3">
                   {post.tags.map(t => <span key={t} className="text-[9px] text-emerald-900">#{t.toUpperCase()}</span>)}
                </div>
              </div>
              <div className="text-emerald-500 font-mono text-sm hidden md:block opacity-0 group-hover:opacity-100 transition-opacity">
                EXTERNAL_LINK &gt;&gt;
              </div>
            </div>
          </a>
        ))}
      </div>
      
      {filteredPosts.length === 0 && (
        <div className="text-center py-20 font-mono text-emerald-900">
          [NO_RECORDS_FOUND]
        </div>
      )}
    </div>
  );
};
