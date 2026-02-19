
import React, { useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { BLOG_POSTS } from '../data/content';
import { MarkdownRenderer } from '../components/MarkdownRenderer';

export const BlogPostDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  
  const post = useMemo(() => BLOG_POSTS.find(p => p.id === id), [id]);

  const seriesPosts = useMemo(() => {
    if (!post?.seriesId) return [];
    return BLOG_POSTS
      .filter(p => p.seriesId === post.seriesId)
      .sort((a, b) => (a.seriesOrder || 0) - (b.seriesOrder || 0));
  }, [post]);

  if (!post) {
    return (
      <div className="text-center py-20">
        <h1 className="text-4xl text-white">Post not found</h1>
        <Link to="/blog" className="text-emerald-500 hover:underline mt-4 block">Back to Blog</Link>
      </div>
    );
  }

  const currentIndex = seriesPosts.findIndex(p => p.id === post.id);
  const prevPost = currentIndex > 0 ? seriesPosts[currentIndex - 1] : null;
  const nextPost = currentIndex < seriesPosts.length - 1 ? seriesPosts[currentIndex + 1] : null;

  return (
    <div className="max-w-3xl mx-auto">
      <Link to="/blog" className="text-emerald-500 hover:text-emerald-400 transition-colors mb-8 inline-flex items-center group">
        <svg className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
        Back to Archive
      </Link>

      <img src={post.coverImage} alt="" className="w-full h-64 md:h-96 object-cover rounded-3xl mb-12 border border-zinc-800" />
      
      <div className="mb-12">
        <div className="flex items-center space-x-4 mb-4">
          <span className="text-emerald-500 font-mono text-sm">{post.date}</span>
          {post.tags.map(t => (
            <span key={t} className="text-xs text-zinc-500 font-medium">#{t}</span>
          ))}
        </div>
        <h1 className="text-4xl md:text-5xl font-black text-white leading-tight">{post.title}</h1>
      </div>

      {post.seriesId && (
        <div className="bg-zinc-900/50 border border-emerald-500/20 p-6 rounded-2xl mb-12">
          <h3 className="text-emerald-400 font-bold mb-4 uppercase tracking-wider text-xs">Series Content</h3>
          <div className="space-y-3">
            {seriesPosts.map(p => (
              <Link 
                key={p.id} 
                to={`/blog/${p.id}`}
                className={`flex items-center space-x-3 text-sm transition-colors ${
                  p.id === post.id ? 'text-white font-bold' : 'text-zinc-500 hover:text-emerald-300'
                }`}
              >
                <span className={`w-2 h-2 rounded-full ${p.id === post.id ? 'bg-emerald-500' : 'bg-zinc-700'}`} />
                <span>Part {p.seriesOrder}: {p.title}</span>
              </Link>
            ))}
          </div>
        </div>
      )}

      <div className="prose-wrapper mb-20">
        <MarkdownRenderer content={post.content} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-t border-zinc-800 pt-12">
        {prevPost && (
          <Link to={`/blog/${prevPost.id}`} className="p-6 bg-zinc-900 rounded-2xl border border-zinc-800 hover:border-emerald-500/30 transition-all text-left group">
            <span className="text-zinc-500 text-xs block mb-1">Previous Part</span>
            <span className="text-white font-bold group-hover:text-emerald-400 transition-colors">{prevPost.title}</span>
          </Link>
        )}
        {nextPost && (
          <Link to={`/blog/${nextPost.id}`} className="p-6 bg-zinc-900 rounded-2xl border border-zinc-800 hover:border-emerald-500/30 transition-all text-right group">
            <span className="text-zinc-500 text-xs block mb-1">Next Part</span>
            <span className="text-white font-bold group-hover:text-emerald-400 transition-colors">{nextPost.title}</span>
          </Link>
        )}
      </div>
    </div>
  );
};
