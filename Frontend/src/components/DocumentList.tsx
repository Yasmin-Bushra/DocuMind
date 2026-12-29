
import { useState } from 'react';
import DocumentCard, { type DocumentStatus } from './DocumentCard';

type DocumentItem = {
  id: number;
  name: string;
  date: string;
  status: DocumentStatus;
};

const documents: DocumentItem[] = [
  {
    id: 1,
    name: 'Employment Contract.pdf',
    date: 'Dec 28, 2026',
    status: 'Completed',
  },
  {
    id: 2,
    name: 'Business Proposal.pdf',
    date: 'Dec 28, 2026',
    status: 'Processing',
  },
  {
    id: 3,
    name: 'Financial Report.pdf',
    date: 'Dec 24, 2026',
    status: 'Completed',
  },
  {
    id: 4,
    name: 'Project Requirements.pdf',
    date: 'Dec 22, 2026',
    status: 'Failed',
  },
];

function DocumentList() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredDocuments = documents.filter((document) =>
    document.name.toLowerCase().includes(searchQuery.trim().toLowerCase()),
  );

  const isSearching = searchQuery.trim().length > 0;

  const displayCount = isSearching
    ? `${filteredDocuments.length} of ${documents.length}`
    : documents.length;

  return (
    <section
      aria-labelledby="recent-docs-heading"
      className="mt-9 flex flex-col gap-4"
    >
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-2">
          <h2
            id="recent-docs-heading"
            className="text-base font-semibold tracking-tight text-dm-on-surface"
          >
            Recent Documents
          </h2>

          <span className="rounded-full bg-dm-secondary-container px-2 py-0.5 text-xs font-medium text-dm-on-secondary-container">
            {displayCount}
          </span>
        </div>

        <div className="relative w-full sm:w-72">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[15px] text-[#59636F]">
            search
          </span>

          <input
            type="search"
            aria-label="Search documents"
            placeholder="Search documents..."
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            className="w-full rounded-lg border border-[#DADCE0] bg-white py-2.5 pl-10 pr-3 text-[13px] text-[#30343B] placeholder:text-[#777D87] transition-colors focus:border-[#AAB4C2] focus:outline-none focus:ring-1 focus:ring-[#AAB4C2]"
          />
        </div>
      </div>

      {filteredDocuments.length > 0 ? (
        <div className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-2">
          {filteredDocuments.map((document) => (
            <DocumentCard
              key={document.id}
              name={document.name}
              date={document.date}
              status={document.status}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center gap-2 rounded-xl border border-dm-outline-variant/60 bg-dm-surface-card p-10 text-center">
          <p className="text-sm font-semibold text-dm-on-surface">
            No matching documents
          </p>

          <p className="max-w-sm text-[13px] text-dm-on-surface-variant">
            No files matched "{searchQuery.trim()}". Try a different keyword.
          </p>

          <button
            type="button"
            onClick={() => setSearchQuery('')}
            className="mt-2 rounded border border-dm-outline-variant px-3 py-1.5 text-[13px] font-medium text-dm-on-surface hover:bg-dm-surface-low"
          >
            Clear search
          </button>
        </div>
      )}
    </section>
  );
}

export default DocumentList;
