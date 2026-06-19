"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { GithubIcon } from "../ui/icons";

interface GithubData {
  profile: {
    followers: number;
    public_repos: number;
    avatar_url: string;
    html_url: string;
  };
  stats: {
    totalStars: number;
    topLanguages: string[];
  };
  recentRepos: {
    id: number;
    name: string;
    description: string;
    url: string;
    stars: number;
    language: string;
  }[];
}

export function GithubSection() {
  const [data, setData] = useState<GithubData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/github")
      .then((res) => res.json())
      .then((d) => {
        setData(d);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <section id="github" className="py-24 relative bg-[#bae6fd] w-full border-t-8 border-white border-dashed">
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-2 text-blue-900 font-heading">GitHub Activity</h2>
            <p className="text-slate-600 font-body text-lg font-medium">Open source contributions and project repositories.</p>
          </div>
          
          {!loading && data && (
            <a 
              href={data.profile.html_url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border-4 border-white hover:border-blue-400 hover:bg-blue-50 hover:-translate-y-1 text-blue-600 text-sm font-bold transition-all shadow-sm"
            >
              <GithubIcon className="w-5 h-5" />
              @bensebastian21
            </a>
          )}
        </motion.div>

        {!loading && data && (
          <div className="grid lg:grid-cols-4 gap-6">
            {/* Stats Sidebar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-1 storybook-card p-6 flex flex-col gap-8"
            >
              <div className="grid grid-cols-2 lg:grid-cols-1 gap-6">
                <div>
                  <p className="text-xs text-slate-500 uppercase font-bold tracking-wider mb-1">Repositories</p>
                  <p className="text-3xl font-heading font-bold text-blue-900">{data.profile.public_repos}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 uppercase font-bold tracking-wider mb-1">Total Stars</p>
                  <p className="text-3xl font-heading font-bold text-blue-900 flex items-center gap-2">
                    {data.stats.totalStars}
                  </p>
                </div>
              </div>
              
              <div>
                <p className="text-xs text-slate-500 uppercase font-bold tracking-wider mb-3">Top Languages</p>
                <div className="flex flex-wrap gap-2">
                  {data.stats.topLanguages.map((lang) => (
                    <span key={lang} className="px-3 py-1 bg-amber-100 border-2 border-white rounded-full text-xs font-bold text-amber-800 shadow-sm">
                      {lang}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Repos Grid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="lg:col-span-3 grid sm:grid-cols-2 gap-4"
            >
              {data.recentRepos.map((repo) => (
                <a
                  key={repo.id}
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="storybook-card p-6 flex flex-col justify-between group hover:-translate-y-2 hover:bg-blue-50 transition-all cursor-pointer"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="text-xl font-bold text-blue-900 truncate pr-4 font-heading">{repo.name}</h4>
                      <Star className="w-5 h-5 text-amber-400 group-hover:scale-110 transition-transform" />
                    </div>
                    <p className="text-sm text-slate-600 mb-6 line-clamp-2 leading-relaxed font-body font-medium">
                      {repo.description || "No description provided."}
                    </p>
                  </div>
                  <div className="flex items-center justify-between mt-auto">
                    <span className="text-xs text-blue-600 font-bold bg-white px-2 py-1 rounded border-2 border-slate-100">{repo.language}</span>
                    <span className="text-xs text-slate-500 font-bold flex items-center gap-1 bg-white px-2 py-1 rounded border-2 border-slate-100">
                      <Star className="w-4 h-4 text-amber-400" /> {repo.stars}
                    </span>
                  </div>
                </a>
              ))}
            </motion.div>
          </div>
        )}
      </div>
    </section>
  );
}
