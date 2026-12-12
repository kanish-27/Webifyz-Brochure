import React, { Component, useCallback, useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Columns2,
  FileText,
  Layers,
  PanelLeft,
  Printer,
  Square,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { BrochurePageRenderer } from './components/BrochurePages';
import { PdfBrochureView } from './components/PdfBrochureView';
import { BROCHURE_META, BROCHURE_PAGES } from './data/brochureData';

class BrochureErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, message: error?.message || 'Unexpected rendering error' };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex h-full min-h-[320px] flex-col items-center justify-center rounded-2xl border border-rose-200 bg-white p-6 text-center text-[#0D2235]">
          <p className="text-sm font-bold text-rose-700">Unable to render brochure page</p>
          <p className="mt-1 text-xs text-[#0D2235]/70">{this.state.message}</p>
          <button
            type="button"
            onClick={() => this.setState({ hasError: false, message: '' })}
            className="mt-4 rounded-lg bg-[#0D2235] px-3 py-1.5 text-xs font-semibold text-white cursor-pointer"
          >
            Retry
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  const [viewerTab, setViewerTab] = useState('interactive'); // 'interactive' | 'pdf'
  const [layoutMode, setLayoutMode] = useState('single'); // 'single' | 'spread' | 'scroll'
  const [currentPageIndex, setCurrentPageIndex] = useState(0);
  const [zoom, setZoom] = useState(100);
  const [showSidebar, setShowSidebar] = useState(true);

  const totalPages = BROCHURE_PAGES.length;

  const visiblePages = useMemo(() => {
    if (layoutMode === 'scroll') return BROCHURE_PAGES;
    if (layoutMode === 'single') return [BROCHURE_PAGES[currentPageIndex]];

    // Spread mode: Page 1 (Cover) stands alone; subsequent pages pair (2-3, 4-5, ..., 12-13)
    if (currentPageIndex === 0) return [BROCHURE_PAGES[0]];
    const pairStart =
      currentPageIndex % 2 === 1 ? currentPageIndex : currentPageIndex - 1;
    return BROCHURE_PAGES.slice(pairStart, pairStart + 2);
  }, [currentPageIndex, layoutMode]);

  const goPrev = useCallback(() => {
    setCurrentPageIndex((prev) => {
      if (layoutMode === 'spread') {
        if (prev <= 1) return 0;
        return prev % 2 === 1 ? Math.max(0, prev - 2) : Math.max(0, prev - 3);
      }
      return Math.max(0, prev - 1);
    });
  }, [layoutMode]);

  const goNext = useCallback(() => {
    setCurrentPageIndex((prev) => {
      if (layoutMode === 'spread') {
        if (prev === 0) return totalPages > 1 ? 1 : 0;
        const pairStart = prev % 2 === 1 ? prev : prev - 1;
        return Math.min(totalPages - 1, pairStart + 2);
      }
      return Math.min(totalPages - 1, prev + 1);
    });
  }, [layoutMode, totalPages]);

  useEffect(() => {
    if (viewerTab !== 'interactive' || layoutMode === 'scroll') return undefined;
    const onKeyDown = (e) => {
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [viewerTab, layoutMode, goNext, goPrev]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#E8E4DA] text-[#0D2235]">
      {/* Top Viewer Toolbar */}
      <header className="no-print sticky top-0 z-30 border-b border-[#0D2235]/10 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
          {/* Left: Brand */}
          <div className="flex items-center gap-3">
            {viewerTab === 'interactive' && (
              <button
                type="button"
                onClick={() => setShowSidebar((v) => !v)}
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#0D2235]/12 text-[#0D2235]/75 hover:bg-[#F5F2EB] transition cursor-pointer"
                title="Toggle page outline"
              >
                <PanelLeft className="h-4 w-4" />
              </button>
            )}
            <div className="flex items-center gap-2.5">
              <img
                src={BROCHURE_META.logoMark}
                alt="Webifyz logo"
                className="h-6 w-auto object-contain"
              />
              <div>
                <h1 className="text-sm font-extrabold tracking-tight text-[#0D2235]">
                  {BROCHURE_META.documentTitle}
                </h1>
                <p className="text-[11px] text-[#0D2235]/55">
                  {BROCHURE_META.edition}
                </p>
              </div>
            </div>
          </div>

          {/* Center: Mode Switcher */}
          <div className="flex items-center gap-1 rounded-xl border border-[#0D2235]/10 bg-[#F5F2EB] p-1">
            <button
              type="button"
              onClick={() => setViewerTab('interactive')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                viewerTab === 'interactive'
                  ? 'bg-white text-[#0D2235] shadow-xs'
                  : 'text-[#0D2235]/65 hover:text-[#0D2235]'
              }`}
            >
              <BookOpen className="h-3.5 w-3.5" />
              Interactive Brochure
            </button>
            <button
              type="button"
              onClick={() => setViewerTab('pdf')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                viewerTab === 'pdf'
                  ? 'bg-white text-[#0D2235] shadow-xs'
                  : 'text-[#0D2235]/65 hover:text-[#0D2235]'
              }`}
            >
              <FileText className="h-3.5 w-3.5" />
              Original PDF
            </button>
          </div>

          {/* Right: Layout, Zoom & Print Controls */}
          <div className="flex flex-wrap items-center gap-2">
            {viewerTab === 'interactive' && (
              <>
                <div className="hidden md:flex items-center gap-1 rounded-lg border border-[#0D2235]/10 bg-[#F5F2EB] p-0.5">
                  <button
                    type="button"
                    onClick={() => setLayoutMode('single')}
                    className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-semibold transition cursor-pointer ${
                      layoutMode === 'single'
                        ? 'bg-white text-[#0D2235] shadow-2xs'
                        : 'text-[#0D2235]/65'
                    }`}
                    title="Single page view"
                  >
                    <Square className="h-3 w-3" />
                    Single
                  </button>
                  <button
                    type="button"
                    onClick={() => setLayoutMode('spread')}
                    className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-semibold transition cursor-pointer ${
                      layoutMode === 'spread'
                        ? 'bg-white text-[#0D2235] shadow-2xs'
                        : 'text-[#0D2235]/65'
                    }`}
                    title="Two-page booklet spread"
                  >
                    <Columns2 className="h-3 w-3" />
                    Spread
                  </button>
                  <button
                    type="button"
                    onClick={() => setLayoutMode('scroll')}
                    className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-semibold transition cursor-pointer ${
                      layoutMode === 'scroll'
                        ? 'bg-white text-[#0D2235] shadow-2xs'
                        : 'text-[#0D2235]/65'
                    }`}
                    title="Scroll all 13 pages"
                  >
                    <Layers className="h-3 w-3" />
                    All
                  </button>
                </div>

                {/* Zoom */}
                <div className="hidden sm:flex items-center gap-1 rounded-lg border border-[#0D2235]/12 bg-white px-1.5 py-1">
                  <button
                    type="button"
                    onClick={() => setZoom((z) => Math.max(70, z - 10))}
                    className="rounded p-1 text-[#0D2235]/70 hover:bg-[#F5F2EB] cursor-pointer"
                    title="Zoom out"
                  >
                    <ZoomOut className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-10 text-center text-[11px] font-mono-code font-medium">
                    {zoom}%
                  </span>
                  <button
                    type="button"
                    onClick={() => setZoom((z) => Math.min(130, z + 10))}
                    className="rounded p-1 text-[#0D2235]/70 hover:bg-[#F5F2EB] cursor-pointer"
                    title="Zoom in"
                  >
                    <ZoomIn className="h-3.5 w-3.5" />
                  </button>
                </div>
              </>
            )}

            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0D2235] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#147B77] transition cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" />
              Print / Save PDF
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      {viewerTab === 'pdf' ? (
        <main className="no-print flex-1">
          <PdfBrochureView />
        </main>
      ) : (
        <div className="no-print flex flex-1 overflow-hidden">
          {/* Left Page Outline Sidebar */}
          {showSidebar && (
            <aside className="hidden lg:flex w-64 shrink-0 flex-col border-r border-[#0D2235]/10 bg-white/80 p-3.5 overflow-y-auto">
              <p className="mb-2.5 px-2 text-[10px] font-mono-code uppercase tracking-widest text-[#0D2235]/55 font-semibold">
                Brochure Pages ({totalPages})
              </p>
              <nav className="space-y-1">
                {BROCHURE_PAGES.map((page, index) => {
                  const isActive =
                    layoutMode === 'scroll'
                      ? false
                      : visiblePages.some((vp) => vp.id === page.id);
                  return (
                    <button
                      key={page.id}
                      type="button"
                      onClick={() => {
                        setCurrentPageIndex(index);
                        if (layoutMode === 'scroll') setLayoutMode('single');
                      }}
                      className={`w-full flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-left transition cursor-pointer ${
                        isActive
                          ? 'bg-[#0D2235] text-white shadow-xs'
                          : 'text-[#0D2235]/80 hover:bg-[#0D2235]/5'
                      }`}
                    >
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-[10px] font-mono-code font-bold ${
                          isActive
                            ? 'bg-[#E5A436] text-[#0D2235]'
                            : 'bg-[#0D2235]/8 text-[#0D2235]/70'
                        }`}
                      >
                        {String(page.pageNumber).padStart(2, '0')}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-xs font-bold">
                          {page.navLabel}
                        </p>
                        <p
                          className={`truncate text-[10px] ${
                            isActive ? 'text-white/65' : 'text-[#0D2235]/50'
                          }`}
                        >
                          {page.headerSection}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </nav>
            </aside>
          )}

          {/* Brochure Canvas */}
          <main className="flex-1 overflow-auto px-4 py-8 sm:px-8">
            <div
              className="mx-auto flex flex-col items-center gap-8 transition-transform duration-200 origin-top"
              style={{
                transform: `scale(${zoom / 100})`,
              }}
            >
              {layoutMode === 'spread' ? (
                <div className="flex flex-col xl:flex-row items-center justify-center gap-4 xl:gap-0">
                  {visiblePages.map((page, idx) => (
                    <div
                      key={page.id}
                      className={`w-[min(92vw,540px)] xl:w-[min(37vw,540px)] sm:aspect-[210/297] overflow-hidden bg-[#F5F2EB] brochure-page-shadow ${
                        visiblePages.length === 2
                          ? idx === 0
                            ? 'xl:rounded-l-2xl xl:border-r xl:border-[#0D2235]/12'
                            : 'xl:rounded-r-2xl'
                          : 'rounded-2xl'
                      }`}
                    >
                      <BrochureErrorBoundary>
                        <BrochurePageRenderer
                          page={page}
                          onOpenPdfMode={() => setViewerTab('pdf')}
                          onNavigatePage={(i) => setCurrentPageIndex(i)}
                        />
                      </BrochureErrorBoundary>
                    </div>
                  ))}
                </div>
              ) : (
                visiblePages.map((page) => (
                  <div
                    key={page.id}
                    className="w-[min(94vw,660px)] sm:aspect-[210/297] overflow-hidden rounded-2xl bg-[#F5F2EB] brochure-page-shadow"
                  >
                    <BrochureErrorBoundary>
                      <BrochurePageRenderer
                        page={page}
                        onOpenPdfMode={() => setViewerTab('pdf')}
                        onNavigatePage={(i) => setCurrentPageIndex(i)}
                      />
                    </BrochureErrorBoundary>
                  </div>
                ))
              )}
            </div>

            {/* Bottom Page Stepper */}
            {layoutMode !== 'scroll' && (
              <div className="sticky bottom-4 z-20 mx-auto mt-6 flex w-fit items-center gap-3 rounded-full border border-[#0D2235]/12 bg-white/95 px-3 py-1.5 shadow-lg backdrop-blur-md">
                <button
                  type="button"
                  onClick={goPrev}
                  disabled={currentPageIndex === 0}
                  className="flex h-7 w-7 items-center justify-center rounded-full text-[#0D2235] hover:bg-[#F5F2EB] disabled:opacity-35 disabled:pointer-events-none cursor-pointer"
                  title="Previous page"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>

                <span className="px-2 text-xs font-mono-code font-semibold text-[#0D2235]">
                  {visiblePages.length === 2
                    ? `Pages ${visiblePages[0].pageNumber}–${visiblePages[1].pageNumber} of ${totalPages}`
                    : `Page ${visiblePages[0].pageNumber} of ${totalPages}`}
                </span>

                <button
                  type="button"
                  onClick={goNext}
                  disabled={
                    layoutMode === 'spread'
                      ? visiblePages[visiblePages.length - 1].pageNumber >=
                        totalPages
                      : currentPageIndex >= totalPages - 1
                  }
                  className="flex h-7 w-7 items-center justify-center rounded-full text-[#0D2235] hover:bg-[#F5F2EB] disabled:opacity-35 disabled:pointer-events-none cursor-pointer"
                  title="Next page"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </main>
        </div>
      )}

      {/* Print-Only Full 13-Page A4 Document Stack */}
      <div className="hidden print-only-stack">
        {BROCHURE_PAGES.map((page) => (
          <div key={page.id} className="print-page">
            <BrochurePageRenderer page={page} />
          </div>
        ))}
      </div>
    </div>
  );
}
