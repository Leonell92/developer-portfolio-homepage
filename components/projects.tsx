'use client'

import { useState } from 'react'
import { ExternalLink, Github, ArrowUpRight, PlayCircle, X } from 'lucide-react'
import { SectionHeader } from './section-header'
import { ScrollReveal } from './scroll-reveal'
import { ProjectVisual } from './project-visual'
import { projects } from '@/lib/portfolio-data'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export default function Projects() {
  const [activeVideo, setActiveVideo] = useState<{
    title: string
    videoUrl: string
    videoPoster?: string
  } | null>(null)
  const featured = projects.filter((p) => p.featured)
  const secondary = projects.filter((p) => !p.featured)

  return (
    <section id="projects" className="section-padding bg-muted/20 overflow-hidden">
      <div className="section-container">
        <SectionHeader
          label="Featured Work"
          title="Featured Projects"
          description="Practical AI assistants, live monitoring systems, business tools, and dashboards built to save time and simplify daily operations."
        />

        <div className="space-y-20">
          {featured.map((project, index) => (
            <ScrollReveal key={project.id} delay={100}>
              <article
                className={cn(
                  'flex flex-col lg:grid lg:grid-cols-2 gap-8 lg:gap-12 lg:items-center',
                  index % 2 === 1 && 'lg:[direction:rtl] lg:*:[direction:ltr]'
                )}
              >
                {/* Mobile-only: title/subtitle above image */}
                <div className="lg:hidden">
                  <p className="text-xs font-medium uppercase tracking-widest text-sky mb-2">
                    {project.subtitle}
                  </p>
                  <h3 className="text-2xl font-semibold text-foreground tracking-tight">
                    {project.title}
                  </h3>
                </div>

                {/* Project image / screenshots */}
                <div className="relative overflow-hidden rounded-xl">
                  <ProjectVisual project={project} />
                  <div className="absolute -inset-y-6 -inset-x-0 bg-sky/5 rounded-2xl blur-2xl -z-10" />
                </div>

                {/* Text content */}
                <div className="space-y-5">
                  {/* Desktop-only: title/subtitle inside text column */}
                  <div className="hidden lg:block">
                    <p className="text-xs font-medium uppercase tracking-widest text-sky mb-2">
                      {project.subtitle}
                    </p>
                    <h3 className="text-2xl md:text-3xl font-semibold text-foreground tracking-tight">
                      {project.title}
                    </h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">{project.description}</p>

                  <ul className="grid sm:grid-cols-2 gap-2">
                    {project.features.map((f) => (
                      <li
                        key={f}
                        className="flex items-center gap-2 text-sm text-foreground/80"
                      >
                        <span className="w-1 h-1 rounded-full bg-sky shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-3">
                    {project.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="px-3 py-2 rounded-lg glass-surface border border-border"
                      >
                        <p className="text-sm font-semibold text-sky">{m.value}</p>
                        <p className="text-[10px] text-muted-foreground uppercase tracking-wide">
                          {m.label}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 text-xs rounded-md bg-sky/10 text-sky border border-sky/20"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-3 pt-2">
                    {project.demo && (
                      <Button asChild variant="default" className="bg-sky text-[#0b1023] hover:bg-sky/90">
                        <a href={project.demo} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="w-4 h-4 mr-1.5" />
                          Live Demo
                        </a>
                      </Button>
                    )}
                    {project.videoUrl && (
                      <Button
                        type="button"
                        variant="outline"
                        className="border-sky/40 text-sky hover:bg-sky/10"
                        onClick={() =>
                          setActiveVideo({
                            title: project.title,
                            videoUrl: project.videoUrl!,
                            videoPoster: project.videoPoster,
                          })
                        }
                      >
                        <PlayCircle className="w-4 h-4 mr-1.5" />
                        Watch 105s Video
                      </Button>
                    )}
                    {project.github && (
                      <Button asChild variant="outline">
                        <a href={project.github} target="_blank" rel="noopener noreferrer">
                          <Github className="w-4 h-4 mr-1.5" />
                          GitHub
                        </a>
                      </Button>
                    )}
                    {project.githubSecondary && (
                      <Button asChild variant="outline">
                        <a href={project.githubSecondary} target="_blank" rel="noopener noreferrer">
                          <Github className="w-4 h-4 mr-1.5" />
                          Backend
                        </a>
                      </Button>
                    )}
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>

        {secondary.length > 0 && (
          <div className="mt-20">
            <h3 className="text-lg font-semibold text-foreground/90 mb-6">
              Additional Business Platforms
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {secondary.map((project, index) => (
            <ScrollReveal
              key={project.id}
              delay={index * 80}
              className={project.screenshots ? 'md:col-span-2 lg:col-span-3' : undefined}
            >
              <article
                className={cn(
                  'group h-full rounded-2xl glass-surface hover-lift overflow-hidden border border-border',
                  project.screenshots
                    ? 'flex flex-col md:grid md:grid-cols-2 md:items-center'
                    : 'flex flex-col'
                )}
              >
                {/* Mobile-only: title above image (screenshot cards only) */}
                {project.screenshots && (
                  <div className="md:hidden p-5 pb-2">
                    <p className="text-[10px] uppercase tracking-widest text-sky mb-1">
                      {project.subtitle}
                    </p>
                    <h3 className="text-xl font-semibold text-foreground group-hover:text-sky transition-colors">
                      {project.title}
                    </h3>
                  </div>
                )}

                {/* Image / mockup */}
                {project.screenshots ? (
                  <div className={cn("p-4 sm:p-5 md:p-6", project.imageRight && "md:order-last")}>
                    <ProjectVisual project={project} />
                  </div>
                ) : (
                  <div className={cn(project.imageRight && "md:order-last")}>
                    <ProjectVisual
                      project={project}
                      mockupClassName="rounded-none border-0 aspect-[16/9]"
                    />
                  </div>
                )}

                {/* Content */}
                <div className="p-5 md:p-6 flex flex-col flex-1">
                  {/* Desktop title for screenshot cards / always visible for non-screenshot */}
                  <div className={project.screenshots ? 'hidden md:block' : ''}>
                    <p className="text-[10px] uppercase tracking-widest text-sky mb-1">
                      {project.subtitle}
                    </p>
                    <h3
                      className={cn(
                        'font-semibold text-foreground mb-2 group-hover:text-sky transition-colors',
                        project.screenshots ? 'text-xl md:text-2xl' : 'text-lg'
                      )}
                    >
                      {project.title}
                    </h3>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">
                    {project.description}
                  </p>
                  {project.screenshots && (
                    <ul className="grid sm:grid-cols-2 gap-2 mb-4">
                      {project.features.map((f) => (
                        <li key={f} className="flex items-center gap-2 text-xs text-foreground/80">
                          <span className="w-1 h-1 rounded-full bg-sky shrink-0" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  )}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tech.slice(0, project.screenshots ? 6 : 4).map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 text-[10px] rounded bg-muted text-muted-foreground"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-4">
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center text-sm text-sky font-medium"
                      >
                        Live Demo
                        <ArrowUpRight className="w-4 h-4 ml-0.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </a>
                    )}
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center text-sm text-muted-foreground hover:text-sky font-medium"
                      >
                        View on GitHub
                        <ArrowUpRight className="w-4 h-4 ml-0.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ))}
            </div>
          </div>
        )}

      </div>

      {activeVideo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="w-full max-w-4xl rounded-2xl border border-white/15 bg-[#0b1023] shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10">
              <div className="flex items-center gap-2 text-[#f8fafc]">
                <PlayCircle className="w-4 h-4 text-sky" />
                <span className="text-sm font-semibold">{activeVideo.title} — 105-Second Walkthrough</span>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Close video modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="bg-black">
              <video
                controls
                autoPlay
                playsInline
                poster={activeVideo.videoPoster}
                className="w-full aspect-video"
              >
                <source src={activeVideo.videoUrl} type="video/mp4" />
              </video>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

