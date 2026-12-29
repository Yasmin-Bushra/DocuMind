
export type DocumentStatus = 'Completed' | 'Processing' | 'Failed';

type DocumentCardProps = {
  name: string;
  date: string;
  status: DocumentStatus;
};

const statusStyles: Record<
  DocumentStatus,
  { badge: string; dot: string }
> = {
  Completed: {
    badge: 'bg-[#D9FBE8] text-[#17633D]',
    dot: 'bg-[#17633D]',
  },
  Processing: {
    badge: 'bg-[#FFF2C7] text-[#854D0E]',
    dot: 'bg-[#A15C12]',
  },
  Failed: {
    badge: 'bg-[#FFE0DD] text-[#B42318]',
    dot: 'bg-[#B42318]',
  },
};

function DocumentCard({ name, date, status }: DocumentCardProps) {
  return (
    <article className="flex flex-col justify-between gap-4 rounded-xl border border-[#DADCE0] bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-colors duration-200 hover:border-[#C9CBD0]">

      {/* Document information */}
      <div className="flex min-w-0 items-start gap-2.5">
        <div
  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-md ${
    status === 'Failed'
      ? 'bg-[#FFE0DD] text-[#B42318]'
      : 'bg-dm-primary-container text-dm-primary'
  }`}
>
  <span className="material-symbols-outlined text-[15px]">
      picture_as_pdf
    </span>
        </div>

        <div className="min-w-0 flex-1">
          <h3
            className="truncate text-sm font-semibold text-dm-on-surface"
            title={name}
          >
            {name}
          </h3>

          <p className="mt-1 text-xs text-dm-on-surface-variant">
            Uploaded {date}
          </p>
        </div>

        <button
          type="button"
          aria-label={`More options for ${name}`}
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-dm-on-surface-variant transition hover:bg-dm-surface-low"
        >
          <span className="material-symbols-outlined text-[14px]">
            more_horiz
          </span>
        </button>
      </div>

      {/* Status */}
      <div className="flex items-center justify-between border-t border-[#E9E9ED] pt-3">
        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles[status].badge}`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${statusStyles[status].dot}`}
          />
          {status}
        </span>

        {status === 'Completed' && (
          <span className="text-[13px] font-medium text-dm-primary">
            Ask AI
          </span>
        )}

        {status === 'Processing' && (
          <span className="text-[13px] text-dm-on-surface-variant">
            Indexing...
          </span>
        )}

        {status === 'Failed' && (
          <span className="text-[13px] font-medium text-rose-600">
            Retry
          </span>
        )}
      </div>
    </article>
  );
}

export default DocumentCard;
