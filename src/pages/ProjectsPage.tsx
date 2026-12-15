import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Download, MessageCircle, X } from 'lucide-react';
import {
  PROJECT_CATEGORIES,
  PROJECTS_DATA,
  ProjectCategory,
  ProjectItem,
} from '../data/content';
import { SITE_CONFIG, getWhatsAppUrl } from '../data/siteConfig';
import { SafeImage } from '../components/SafeImage';

export function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All Projects');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredProjects: ProjectItem[] =
    selectedCategory === 'All Projects'
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((p) => p.category === selectedCategory);

  const activeProject =
    lightboxIndex !== null && filteredProjects[lightboxIndex]
      ? filteredProjects[lightboxIndex]
      : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredProjects.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredProjects.length) % filteredProjects.length
        );
      }
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [lightboxIndex, filteredProjects.length]);

  const handleCategoryChange = (category: ProjectCategory) => {
    setSelectedCategory(category);
    setLightboxIndex(null);
  };

  return (
    <div className="bg-[#fef9ef] min-h-screen">
      {/* Header */}
      <section className="bg-[#202328] text-[#fef9ef]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-28 sm:pt-36 pb-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl space-y-5"
          >
            <p className="text-[13px] font-semibold tracking-wide text-[#fef9ef]/65">
              Portfolio Gallery
            </p>
            <h1 className="font-display text-[clamp(2.5rem,5vw,4.1rem)] font-extrabold tracking-[-0.035em] leading-[1.04]">
              Creative Work. Real Impressions.
            </h1>
            <p className="text-[16px] leading-[1.7] text-[#fef9ef]/75 max-w-2xl">
              Explore signage and visual branding projects categorized directly from our official brochure. Select any image to view full details.
            </p>
          </motion.div>

          {/* Category Filters */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="mt-12 flex flex-wrap items-center gap-2 border-t border-[#fef9ef]/12 pt-6"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => handleCategoryChange(category)}
                  className={`px-4 py-2 rounded-md text-[13px] font-semibold whitespace-nowrap cursor-pointer transition-all duration-150 ${
                    active
                      ? 'bg-[#fef9ef] text-[#18164e]'
                      : 'bg-transparent text-[#fef9ef]/75 border border-[#fef9ef]/20 hover:border-[#fef9ef]/60 hover:text-[#fef9ef]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-10 pb-20">
        <p className="text-[13px] font-semibold text-[#666666] mb-6 tabular-nums">
          Showing {filteredProjects.length}{' '}
          {filteredProjects.length === 1 ? 'item' : 'items'}
          {selectedCategory !== 'All Projects' ? ` in ${selectedCategory}` : ''}
        </p>

        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.article
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="group bg-white rounded-xl border border-[#202328]/12 overflow-hidden flex flex-col transition-all duration-200 hover:border-[#18164e] hover:shadow-[0_16px_34px_-22px_rgba(24,22,78,0.28)]"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  className="w-full text-left flex flex-col flex-1 cursor-pointer focus-visible:outline-offset-[-2px]"
                  aria-label={`View full image for ${project.title}`}
                >
                  <div className="overflow-hidden aspect-[4/3] bg-[#f3ede1] w-full">
                    <SafeImage
                      src={project.image}
                      alt={project.alt}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="p-5 flex flex-col flex-1 space-y-1.5">
                    <p className="text-[12px] text-[#666666] tabular-nums">
                      {project.subCategory} · {project.finish}
                    </p>
                    <h2 className="font-display text-[17px] font-bold text-[#18164e] leading-snug">
                      {project.title}
                    </h2>
                    <p className="text-[13.5px] leading-[1.6] text-[#666666] line-clamp-2 pt-1">
                      {project.description}
                    </p>
                  </div>
                </button>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-12 pt-6 border-t border-[#e7e2d9] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-[13px] text-[#666666] leading-relaxed max-w-2xl">
            Showcasing signage finishes, lighting styles, and print fabrications featured in the official {SITE_CONFIG.fullBrandName} brochure.
          </p>
          <a
            href={SITE_CONFIG.brochureUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#18164e] hover:underline whitespace-nowrap shrink-0"
          >
            <Download className="w-4 h-4" />
            <span>Download Brochure (PDF)</span>
          </a>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeProject && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label={activeProject.title}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 bg-[#202328]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl bg-[#fef9ef] rounded-2xl overflow-hidden shadow-2xl border border-[#e7e2d9] grid grid-cols-1 md:grid-cols-12 max-h-[90vh]"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close image preview"
                className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-[#fef9ef]/90 text-[#18164e] border border-[#e7e2d9] flex items-center justify-center cursor-pointer hover:bg-[#18164e] hover:text-[#fef9ef] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="md:col-span-8 bg-[#202328] flex items-center justify-center relative min-h-[260px] max-h-[55vh] md:max-h-[82vh]">
                <SafeImage
                  src={activeProject.image}
                  alt={activeProject.alt}
                  loading="eager"
                  className="w-full h-full object-contain max-h-[55vh] md:max-h-[82vh]"
                />
                {filteredProjects.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex(
                          (lightboxIndex - 1 + filteredProjects.length) %
                            filteredProjects.length
                        )
                      }
                      aria-label="Previous project"
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#fef9ef]/90 text-[#18164e] flex items-center justify-center cursor-pointer hover:bg-white transition-colors"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex((lightboxIndex + 1) % filteredProjects.length)
                      }
                      aria-label="Next project"
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#fef9ef]/90 text-[#18164e] flex items-center justify-center cursor-pointer hover:bg-white transition-colors"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="md:col-span-4 p-6 sm:p-7 flex flex-col justify-between gap-6 overflow-y-auto">
                <div className="space-y-3 pr-8 md:pr-0">
                  <p className="text-[12px] font-medium text-[#666666] tabular-nums">
                    {activeProject.subCategory} · {lightboxIndex + 1} / {filteredProjects.length}
                  </p>
                  <h2 className="font-display text-[22px] font-bold text-[#18164e] leading-snug">
                    {activeProject.title}
                  </h2>
                  <p className="text-[14px] leading-[1.65] text-[#202328]/80">
                    {activeProject.description}
                  </p>
                  <p className="text-[13px] text-[#666666] pt-2 border-t border-[#e7e2d9]">
                    <span className="font-semibold text-[#18164e]">Finish:</span>{' '}
                    {activeProject.finish}
                  </p>
                </div>

                <a
                  href={getWhatsAppUrl(
                    `Hello BALA ARTS, I saw "${activeProject.title}" (${activeProject.category}) in your gallery and would like to enquire about a similar signage solution.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#18164e] text-[#fef9ef] text-[13.5px] font-medium whitespace-nowrap hover:bg-[#232069] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Enquire About This Style</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
