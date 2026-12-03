"use client";

import { motion } from "framer-motion";
import { ArrowRight, Calendar, User, Tag } from "lucide-react";
import GlassNavbar from "@/components/glass-navbar";
import Image from "next/image";
import Link from "next/link";

import { BLOGS } from "@/data/blog-data";
import { useState } from "react";

export default function BlogsPage() {
  const [activeFilter, setActiveFilter] = useState("All Posts");

  const filteredBlogs = activeFilter === "All Posts" 
    ? BLOGS 
    : BLOGS.filter(b => b.category.includes(activeFilter) || b.title.includes(activeFilter));

  const featuredPost = BLOGS[0];
  const gridBlogs = activeFilter === "All Posts" ? filteredBlogs.slice(1) : filteredBlogs;

  return (
    <main className="min-h-screen bg-obsidian text-white pt-28 md:pt-32 pb-28 md:pb-40 relative overflow-x-clip font-sans">
      <GlassNavbar />

      {/* Background */}
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-full w-full bg-[radial-gradient(circle_at_center,var(--primary-accent)_0%,transparent_70%)]" />
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 md:px-12">
        <section className="max-w-4xl mb-12 md:mb-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl sm:text-6xl md:text-[8rem] font-black uppercase leading-none mb-6 md:mb-12">
               BLOGS_
            </h1>
          </motion.div>
        </section>

        {/* Featured Post Hero */}
        <section className="mb-12 md:mb-24">
          {BLOGS.slice(0, 1).map((featured) => (
            <Link key={featured.slug} href={`/blog/${featured.slug}`} className="group block relative rounded-3xl md:rounded-[3rem] overflow-hidden border border-white/10 bg-white/5 min-h-[360px] md:aspect-[21/9] md:min-h-[380px]">
              <Image 
                src={featured.image} 
                alt={featured.title} 
                fill 
                className="object-cover opacity-40 group-hover:scale-105 group-hover:opacity-60 transition-all duration-1000" 
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/50 to-transparent" />
              <div className="relative md:absolute inset-0 p-6 sm:p-8 md:p-16 flex flex-col justify-end max-w-4xl min-h-[360px] md:min-h-0">
                 <div className="flex flex-wrap items-center gap-3 mb-4 md:mb-6">
                    <span className="px-3 py-1 rounded bg-primary-accent text-black text-xs md:text-[9px] font-black uppercase tracking-wider md:tracking-widest">Featured Post</span>
                    <span className="text-xs md:text-[9px] font-mono text-zinc-300 md:text-zinc-400 uppercase tracking-wider md:tracking-widest">{featured.date}</span>
                 </div>
                 <h2 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-black uppercase text-white mb-4 md:mb-6 leading-tight tracking-tighter">
                    {featured.title}
                 </h2>
                 <p className="text-sm md:text-lg text-zinc-300 md:text-zinc-400 font-light max-w-2xl leading-relaxed mb-6 md:mb-8 line-clamp-3 md:line-clamp-2">
                    {featured.excerpt}
                 </p>
                 <div className="flex items-center gap-3 text-primary-accent font-black uppercase text-xs md:text-[10px] tracking-widest">
                    Enter the future <ArrowRight size={16} />
                 </div>
              </div>
            </Link>
          ))}
        </section>

        {/* Filters */}
        <div className="flex flex-wrap gap-2.5 sm:gap-4 mb-10 md:mb-20 pb-2">
           {["All Posts", "AI TVC", "Production", "Marketing", "Strategy"].map((tag, i) => (
             <button 
               key={i}
               onClick={() => setActiveFilter(tag)}
               className={`px-5 py-2.5 sm:px-8 sm:py-3 rounded-full border text-xs md:text-[10px] font-mono uppercase tracking-wider md:tracking-widest transition-all whitespace-nowrap ${
                 activeFilter === tag 
                 ? "bg-primary-accent text-black border-primary-accent shadow-[0_0_20px_rgba(var(--primary-accent-rgb),0.4)]" 
                 : "bg-white/5 text-zinc-300 md:text-zinc-400 border-white/10 md:border-white/5 hover:text-white hover:border-primary-accent/50"
               }`}
             >
               {tag}
             </button>
           ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 lg:gap-12">
          {gridBlogs.map((blog) => (
            <motion.article
              key={blog.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="group min-w-0 flex flex-col h-full bg-white/5 rounded-3xl md:rounded-[2.5rem] overflow-hidden border border-white/10 md:border-white/5 hover:border-primary-accent/30 transition-all duration-500 shadow-xl"
            >
              <div className="relative aspect-[16/10] bg-zinc-900 overflow-hidden">
                 <Image 
                   src={blog.image} 
                   alt={blog.title} 
                   fill 
                   className="object-cover opacity-60 group-hover:scale-110 group-hover:opacity-80 transition-all duration-1000" 
                 />
                 <div className="absolute top-4 left-4 md:top-6 md:left-6 p-2 rounded-lg bg-black/40 backdrop-blur-md text-primary-accent border border-primary-accent/20">
                    <Tag size={16} />
                 </div>
              </div>

              <div className="p-6 sm:p-8 md:p-10 flex flex-col flex-1">
                 <div className="flex flex-wrap items-center gap-4 md:gap-6 text-xs md:text-[10px] font-mono text-zinc-400 md:text-zinc-500 uppercase tracking-wider md:tracking-widest mb-4 md:mb-6 border-b border-white/5 pb-4 md:pb-6">
                    <span className="flex items-center gap-2"><Calendar size={12} className="text-primary-accent" /> {blog.date}</span>
                    <span className="flex items-center gap-2"><User size={12} className="text-zinc-500" /> {blog.author}</span>
                 </div>
                 
                 <h2 className="text-xl sm:text-2xl md:text-3xl font-black uppercase text-white mb-4 md:mb-6 leading-tight transition-colors duration-300 line-clamp-3">
                    {blog.title}
                 </h2>
                 
                 <p className="text-zinc-300 md:text-zinc-400 font-light leading-relaxed text-sm md:text-xs md:tracking-wider mb-6 md:mb-10 flex-1">
                    {blog.excerpt}
                 </p>

                 <div className="pt-5 md:pt-8 border-t border-white/5 mt-auto">
                    <Link 
                      href={`/blog/${blog.slug}`}
                      className="inline-flex items-center gap-3 text-xs md:text-[11px] font-black uppercase tracking-widest text-primary-accent group/btn"
                    >
                      Read more <ArrowRight size={14} className="group-hover/btn:translate-x-2 transition-transform" />
                    </Link>
                 </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </main>
  );
}
