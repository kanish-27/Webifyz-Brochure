import React, { useEffect, useRef, useState } from 'react';
import {
  Download,
  ExternalLink,
  FileText,
  FolderOpen,
  Trash2,
  Upload,
} from 'lucide-react';
import { BROCHURE_META } from '../data/brochureData';

export function PdfBrochureView() {
  const fileInputRef = useRef(null);
  const [defaultPdfExists, setDefaultPdfExists] = useState(false);
  const [checkingDefault, setCheckingDefault] = useState(true);
  const [uploadedPdfUrl, setUploadedPdfUrl] = useState(null);
  const [uploadedFileName, setUploadedFileName] = useState('');
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    let active = true;
    fetch(BROCHURE_META.defaultPdfPath, { method: 'HEAD' })
      .then((res) => {
        if (!active) return;
        const contentType = res.headers.get('content-type') || '';
        setDefaultPdfExists(res.ok && contentType.includes('pdf'));
      })
      .catch(() => {
        if (active) setDefaultPdfExists(false);
      })
      .finally(() => {
        if (active) setCheckingDefault(false);
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    return () => {
      if (uploadedPdfUrl) {
        URL.revokeObjectURL(uploadedPdfUrl);
      }
    };
  }, [uploadedPdfUrl]);

  const handleFile = (file) => {
    if (!file) return;
    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      return;
    }
    if (uploadedPdfUrl) {
      URL.revokeObjectURL(uploadedPdfUrl);
    }
    const nextUrl = URL.createObjectURL(file);
    setUploadedPdfUrl(nextUrl);
    setUploadedFileName(file.name);
  };

  const activePdfUrl = uploadedPdfUrl || (defaultPdfExists ? BROCHURE_META.defaultPdfPath : null);
  const activeTitle = uploadedFileName || 'company-brochure.pdf';

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6">
      {/* Control Header */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#131B1E]/10 bg-white p-4 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
            <FileText className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-[#131B1E]">
              PDF Brochure Visual Viewer
            </h2>
            <p className="text-xs text-[#131B1E]/65">
              {activePdfUrl
                ? `Viewing: ${activeTitle}`
                : 'Load your PDF brochure file or place it in public/brochure/company-brochure.pdf'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <input
            ref={fileInputRef}
            type="file"
            accept="application/pdf,.pdf"
            className="hidden"
            onChange={(e) => handleFile(e.target.files?.[0])}
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#131B1E] px-3.5 py-2 text-xs font-semibold text-white hover:bg-teal-800 transition cursor-pointer"
          >
            <Upload className="h-3.5 w-3.5" />
            Choose PDF File
          </button>
          {activePdfUrl && (
            <>
              <a
                href={activePdfUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#131B1E]/15 bg-white px-3 py-2 text-xs font-medium text-[#131B1E] hover:bg-[#F6F5F1] transition"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Open Tab
              </a>
              <a
                href={activePdfUrl}
                download={activeTitle}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#131B1E]/15 bg-white px-3 py-2 text-xs font-medium text-[#131B1E] hover:bg-[#F6F5F1] transition"
              >
                <Download className="h-3.5 w-3.5" />
                Download
              </a>
            </>
          )}
          {uploadedPdfUrl && (
            <button
              type="button"
              onClick={() => {
                URL.revokeObjectURL(uploadedPdfUrl);
                setUploadedPdfUrl(null);
                setUploadedFileName('');
              }}
              className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-2 text-xs font-medium text-rose-700 hover:bg-rose-100 transition cursor-pointer"
              title="Clear uploaded preview"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Viewer or Dropzone */}
      {activePdfUrl ? (
        <div className="overflow-hidden rounded-2xl border border-[#131B1E]/12 bg-white brochure-page-shadow">
          <iframe
            title="Company Brochure PDF"
            src={`${activePdfUrl}#view=FitH`}
            className="h-[78vh] w-full border-0"
          />
        </div>
      ) : (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setIsDragging(false);
            handleFile(e.dataTransfer.files?.[0]);
          }}
          className={`flex flex-col items-center justify-center rounded-2xl border-2 border-dashed p-12 text-center transition ${
            isDragging
              ? 'border-teal-600 bg-teal-50/70'
              : 'border-[#131B1E]/20 bg-white/80'
          }`}
        >
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#131B1E]/5 text-[#131B1E]/70">
            <FolderOpen className="h-7 w-7" />
          </div>
          <h3 className="mt-4 text-base font-bold text-[#131B1E]">
            {checkingDefault
              ? 'Checking for default PDF...'
              : 'Ready for Your Company Brochure PDF'}
          </h3>
          <p className="mt-2 max-w-md text-xs leading-relaxed text-[#131B1E]/65">
            Drag and drop your PDF here to preview it immediately on the website,
            or save it at{' '}
            <code className="rounded bg-[#131B1E]/8 px-1.5 py-0.5 font-mono-code text-[11px]">
              broucher/public/brochure/company-brochure.pdf
            </code>{' '}
            so it loads automatically.
          </p>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-teal-700 px-4 py-2.5 text-xs font-semibold text-white hover:bg-teal-800 transition cursor-pointer"
          >
            <Upload className="h-4 w-4" />
            Select PDF Brochure
          </button>
        </div>
      )}
    </div>
  );
}
