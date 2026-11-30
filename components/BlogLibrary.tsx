'use client';

import Link from 'next/link';
import { useState, type ReactNode } from 'react';

export type BlogCard = { id: string; href: string; category: string; label: string; title: string; summary: string; readTime: string };

const FILTERS: [string, string][] = [
  ['all', 'All blogs'],
  ['schools', 'School comparisons'],
  ['admissions', 'Admissions'],
  ['fees', 'Fees'],
  ['boards', 'Boards'],
  ['planning', 'Planning'],
];

export default function BlogLibrary({ blogs, children }: { blogs: BlogCard[]; children: ReactNode }) {
  const [category, setCategory] = useState('all');
  return (
    <>
      <section className="page-hero">
        <div className="container">
          {children}
          <div className="chips" role="group" aria-label="Blog filters">
            {FILTERS.map(([value, label]) => (
              <button
                key={value}
                className="chip"
                type="button"
                aria-pressed={category === value}
                aria-controls="blog-grid"
                onClick={() => setCategory(value)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </section>
      <section className="section soft-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Latest blogs</span>
              <h2>Parent decision library</h2>
            </div>
          </div>
          <div className="article-grid" id="blog-grid">
            {blogs.map((blog) => (
              <article
                key={blog.id}
                className="card article-card clickable-card"
                data-hidden={String(category !== 'all' && blog.category !== category)}
              >
                <span className="eyebrow">{blog.label}</span>
                <h3>
                  <Link className="stretched-link" href={blog.href}>
                    {blog.title}
                  </Link>
                </h3>
                <p>{blog.summary}</p>
                <span className="muted">{blog.readTime}</span>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
