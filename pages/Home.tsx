
import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { BLOG_POSTS } from '../data/content';

const TechModule: React.FC<{ title: string; skills: string[]; level: number; icon: React.ReactNode }> = ({ title, skills, level, icon }) => (
  <div className="hacker-border bg-emerald-500/[0.02] p-8 space-y-6 group hover:bg-emerald-500/[0.08] transition-all duration-500 relative overflow-hidden">
    <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-30 transition-opacity">
      <div className="text-[40px] font-mono tracking-tighter">0x{level.toString(16).toUpperCase()}</div>
    </div>
    
    <div className="flex items-center space-x-4">
      <div className="text-emerald-500 bg-emerald-500/10 p-3 hacker-border">
        {icon}
      </div>
      <div>
        <h3 className="text-white font-bold font-mono tracking-widest uppercase">{title}</h3>
        <div className="text-[9px] font-mono text-emerald-800 uppercase">Vector_Authorized</div>
      </div>
    </div>

    <div className="space-y-3">
      {skills.map(s => (
        <div key={s} className="space-y-1">
          <div className="flex items-center justify-between text-[10px] font-mono">
            <span className="text-emerald-100/70">{s}</span>
            <span className="text-emerald-500">{level * 10}%</span>
          </div>
          <div className="w-full h-[2px] bg-emerald-900/20 rounded-full overflow-hidden">
            <div className="h-full bg-emerald-500/40 group-hover:bg-emerald-400 transition-all duration-1000" style={{ width: `${level * 10}%` }} />
          </div>
        </div>
      ))}
    </div>
  </div>
);

const SocialLink: React.FC<{ label: string; url: string; icon: React.ReactNode }> = ({ label, url, icon }) => (
  <a 
    href={url} 
    target="_blank" 
    rel="noopener noreferrer"
    className="flex items-center space-x-3 p-4 hacker-border bg-zinc-950/50 hover:bg-emerald-500/10 transition-all group w-full"
  >
    <div className="text-emerald-500 group-hover:scale-110 transition-transform">
      {icon}
    </div>
    <div className="flex-1">
      <div className="text-[10px] text-emerald-800 font-mono uppercase tracking-tighter">Connect_Via</div>
      <div className="text-white font-bold font-mono text-sm">{label}</div>
    </div>
    <div className="text-emerald-900 group-hover:text-emerald-500 transition-colors">
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
    </div>
  </a>
);

export const Home: React.FC = () => {
  const navigate = useNavigate();
  
  const categories = useMemo(() => {
    const tagsSet = new Set<string>();
    BLOG_POSTS.forEach(post => post.tags.forEach(tag => tagsSet.add(tag)));
    return Array.from(tagsSet).sort();
  }, []);

  const handleCategoryClick = (category: string) => {
    // Navigate to blog list with category state
    navigate('/blog', { state: { filter: category } });
  };

  return (
    <div className="space-y-32">
      {/* Hero Section */}
      <section className="relative">
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <div className="flex-1 space-y-6">
            <div className="inline-block px-3 py-1 bg-emerald-500/10 border border-emerald-500/40 text-emerald-500 text-[10px] font-mono tracking-widest uppercase">
              Identity Verified: Level 4 Security Clearance
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tighter leading-none">
              WHO AM I? <span className="text-emerald-500">E1L1YA</span>
              <span className="cursor-blink"></span>
            </h1>
            <p className="text-emerald-100/60 font-mono text-lg max-w-xl leading-relaxed">
              Full-spectrum Offensive Security Specialist & Pentester. 
              I specialize in web application security, network intrusion, and red teaming operations.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 pt-4">
              <a 
                href="#personal-blog" 
                className="attention-btn px-8 py-4 bg-emerald-600 text-black font-black font-mono transition-all text-sm uppercase text-center"
              >
                ACCESS_BLOGS.SH
              </a>
              <a 
                href="https://youtube.com/@e1l1ya" 
                target="_blank"
                className="attention-btn px-8 py-4 border border-emerald-500/40 text-emerald-500 hover:bg-emerald-500/10 font-mono transition-all text-sm uppercase text-center"
              >
                WATCH_VIDEOS.SYS
              </a>
            </div>
          </div>
          <div className="w-full md:w-80 h-80 hacker-border p-4 bg-emerald-500/5 flex items-center justify-center relative overflow-hidden">
             <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.1),transparent_70%)] animate-pulse" />
             <div className="text-center space-y-4 relative z-10">
               <div className="w-32 h-32 mx-auto bg-zinc-950 rounded-full flex items-center justify-center border-2 border-emerald-500/20 group hover:border-emerald-500 transition-colors duration-700">
                  <svg className="w-16 h-16 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path>
                  </svg>
               </div>
               <div className="font-mono text-[10px] text-emerald-800 uppercase tracking-tighter">
                  Location: [REDACTED]<br/>
                  Status: PENTESTING_PHASE
               </div>
             </div>
          </div>
        </div>
      </section>

      {/* Skill_set (Advanced Visualization) */}
      <section className="space-y-12">
        <div className="flex items-center space-x-6">
          <div className="px-4 py-2 bg-emerald-500 text-black font-black font-mono text-xs uppercase tracking-widest">
            SYSTEM_CAPABILITIES
          </div>
          <div className="h-px flex-1 bg-emerald-900/40" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <TechModule 
            title="Web Intrusion" 
            level={9} 
            skills={['Burp Suite Expert', 'SQL Injection', 'XXE/SSRF', 'DOM XSS', 'API Pwn']}
            icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" /></svg>}
          />
          <TechModule 
            title="Infrastructure" 
            level={8} 
            skills={['AD Exploitation', 'Post-Ex', 'Lateral Movement', 'Pivoting', 'Exfiltration']}
            icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>}
          />
          <TechModule 
            title="Automation" 
            level={7} 
            skills={['Python/Go Scripts', 'Custom Fuzzers', 'CI/CD Security', 'Exploit Dev', 'Cloud Sec']}
            icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>}
          />
        </div>
      </section>

      {/* GitBook Section */}
      <section className="p-10 hacker-border bg-emerald-500/[0.03] relative group">
        <div className="max-w-2xl space-y-6 relative z-10">
          <h2 className="text-3xl font-bold text-white font-mono uppercase tracking-tighter">Knowledge_Vault</h2>
          <p className="text-emerald-100/60 font-mono text-base leading-relaxed">
            Methodologies, research papers, and technical logs. My personal field manual for offensive operations is open for review.
          </p>
          <a 
            href="https://e1l1ya.gitbook.io" 
            target="_blank" 
            className="attention-btn inline-flex items-center space-x-3 px-6 py-3 bg-zinc-900 border border-emerald-500/20 text-emerald-400 font-mono text-xs uppercase"
          >
            <span>[OPEN_GITBOOK_ARCHIVE]</span>
          </a>
        </div>
      </section>

      {/* Personal Blog (Categories) */}
      <section id="personal-blog" className="space-y-12 scroll-mt-24">
        <div className="flex items-center space-x-6">
          <div className="px-4 py-2 bg-emerald-500 text-black font-black font-mono text-xs uppercase tracking-widest">
            PERSONAL_BLOG
          </div>
          <div className="h-px flex-1 bg-emerald-900/40" />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map(category => (
            <div 
              key={category}
              onClick={() => handleCategoryClick(category)}
              className="group cursor-pointer p-10 hacker-border bg-zinc-950/50 hover:bg-emerald-500/10 transition-all flex flex-col items-center justify-center space-y-4 text-center attention-btn"
            >
              <div className="text-emerald-500 font-bold font-mono text-sm uppercase tracking-widest">{category}</div>
              <div className="text-[9px] text-emerald-800 font-mono">INDEX_LOADED</div>
            </div>
          ))}
          <div 
            onClick={() => navigate('/blog')}
            className="group cursor-pointer p-10 hacker-border bg-emerald-500/5 hover:bg-emerald-600 hover:text-black transition-all flex flex-col items-center justify-center text-center attention-btn"
          >
            <div className="font-black font-mono text-sm uppercase tracking-widest">ALL_ENTRIES</div>
          </div>
        </div>
      </section>

      {/* Connect_Stream */}
      <section className="space-y-12 pb-20">
        <div className="flex items-center space-x-6">
          <div className="px-4 py-2 bg-emerald-500 text-black font-black font-mono text-xs uppercase tracking-widest">
            CONNECT_STREAM
          </div>
          <div className="h-px flex-1 bg-emerald-900/40" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <SocialLink 
            label="GITHUB" 
            url="https://github.com/e1l1ya" 
            icon={<svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>}
          />
          <SocialLink 
            label="LINKEDIN" 
            url="https://linkedin.com/in/e1l1ya" 
            icon={<svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.238 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>}
          />
          <SocialLink 
            label="MEDIUM" 
            url="https://medium.com/@e1l1ya" 
            icon={<svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M2.846 5.287c.03-.01.057-.014.078-.014.06 0 .115.035.153.096l2.36 3.73 3.321 5.253 3.321-5.253 2.36-3.73c.038-.06.093-.096.153-.096.021 0 .048.004.078.014l5.367 1.66c.112.034.16.14.11.233l-4.102 7.391 4.102 7.391c.05.093.002.199-.11.233l-5.367 1.66c-.03.01-.057.014-.078.014-.06 0-.115-.035-.153-.096l-2.36-3.73-3.321-5.253-3.321 5.253-2.36 3.73c-.038.06-.093.096-.153.096-.021 0-.048-.004-.078-.014l-5.367-1.66c-.112-.034-.16-.14-.11-.233l4.102-7.391-4.102-7.391c-.05-.093-.002-.199.11-.233l5.367-1.66z"/></svg>}
          />
          <SocialLink 
            label="YOUTUBE" 
            url="https://youtube.com/@e1l1ya" 
            icon={<svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>}
          />
        </div>
      </section>
    </div>
  );
};
