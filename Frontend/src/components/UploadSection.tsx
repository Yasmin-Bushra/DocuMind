import { useRef, useState, type ChangeEvent } from 'react';

function UploadSection() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    if (file.type !== 'application/pdf') {
      setSelectedFile(null);
      alert('Please select a PDF file.');
      return;
    }

    setSelectedFile(file);
  }

  return (
    <section className="rounded-2xl border border-dm-primary-container bg-[radial-gradient(ellipse_at_top,rgba(27,58,89,0.05),transparent_65%),linear-gradient(to_bottom,rgba(237,243,249,0.6),#ffffff)] px-6 py-9 text-center shadow-sm ring-1 ring-inset ring-white/70 sm:px-10 sm:py-10">
      <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-dm-primary text-dm-on-primary shadow-md shadow-dm-primary/15 ring-1 ring-white/15">
        <span className="material-symbols-outlined text-[22px]">
          cloud_upload
        </span>
      </div>

      <h2 className="text-[16px] font-semibold tracking-tight text-slate-900">
        Upload your documents
      </h2>

      <p className="mx-auto mt-1 max-w-md text-[13px] text-slate-500">
        Choose a PDF from your device to add it to your workspace.
      </p>

      <input
        ref={fileInputRef}
        type="file"
        accept="application/pdf"
        className="hidden"
        onChange={handleFileChange}
      />

      <button
        type="button"
        onClick={() => fileInputRef.current?.click()}
        className="mt-5 inline-flex items-center gap-1.5 rounded-lg bg-dm-primary px-4 py-2 text-[13px] font-semibold text-dm-on-primary shadow-sm transition hover:bg-dm-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dm-primary focus-visible:ring-offset-2 active:scale-[0.98]"
      >
        <span className="material-symbols-outlined text-[14px]">
          upload_file
        </span>
        Upload PDF
      </button>

      {selectedFile && (
        <div className="mx-auto mt-5 inline-flex max-w-full items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1.5 text-[13px] font-medium text-emerald-800">
          <span className="material-symbols-outlined text-[14px] text-emerald-600">
            check_circle
          </span>
          <span className="truncate">Selected: {selectedFile.name}</span>
        </div>
      )}

      <p className="mt-3.5 text-[11px] font-medium tracking-wider text-slate-400 uppercase">
        PDF files only
      </p>
    </section>
  );
}

export default UploadSection;
