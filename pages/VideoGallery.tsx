
import React from 'react';
import { VIDEOS } from '../data/content';
import { MarkdownRenderer } from '../components/MarkdownRenderer';

export const VideoGallery: React.FC = () => {
  return (
    <div className="space-y-16">
      <div className="max-w-3xl border-l-2 border-emerald-500 pl-8 py-4">
        <h1 className="text-4xl font-bold text-white mb-4 font-mono uppercase tracking-tighter">SIGINT_BROADCAST</h1>
        <p className="text-emerald-100/60 font-mono">
          Visual technical briefs, walkthroughs, and security intelligence. 
          Streaming via <span className="text-emerald-500">YouTube @e1l1ya</span>.
        </p>
      </div>

      <div className="space-y-32">
        {VIDEOS.map(video => (
          <div key={video.id} className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7">
              <div className="aspect-video bg-zinc-950 p-2 hacker-border">
                <iframe
                  className="w-full h-full grayscale hover:grayscale-0 transition-all duration-700"
                  src={`https://www.youtube.com/embed/${video.youtubeId}`}
                  title={video.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            </div>
            
            <div className="lg:col-span-5 space-y-6 pt-2">
              <div className="border-b border-emerald-900/30 pb-6">
                <span className="text-emerald-700 font-mono text-[10px] block mb-2">TIMESTAMP: {video.publishedAt}</span>
                <h2 className="text-2xl font-bold text-white font-mono mb-4 uppercase leading-tight">{video.title}</h2>
                <div className="flex flex-wrap gap-2">
                  {video.tags.map(t => (
                    <span key={t} className="px-2 py-0.5 border border-emerald-900 text-emerald-700 text-[10px] font-mono">
                      {t.toUpperCase()}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="bg-emerald-500/5 p-6 border border-emerald-900/30">
                 <MarkdownRenderer content={video.description} />
              </div>
              
              <a 
                href={`https://youtube.com/watch?v=${video.youtubeId}`} 
                target="_blank"
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-black font-bold font-mono text-center flex items-center justify-center space-x-2 transition-all uppercase text-sm"
              >
                <span>OPEN_IN_YOUTUBE.SH</span>
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
