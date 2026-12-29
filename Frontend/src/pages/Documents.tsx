
import { useState } from 'react';
import MainLayout from '../components/MainLayout';
import DocumentRow from '../components/DocumentRow';
import type { DocumentStatus } from '../components/DocumentCard';

type DocumentItem = {
  id: number;
  name: string;
  date: string;
  status: DocumentStatus;
};

const initialDocuments: DocumentItem[] = [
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

type StatusFilter = 'All' | DocumentStatus;

const filters: StatusFilter[] = [
  'All',
  'Completed',
  'Processing',
  'Failed',
];

function Documents() {
  const [documents, setDocuments] =
    useState<DocumentItem[]>(initialDocuments);

  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] =
    useState<StatusFilter>('All');

  const filteredDocuments = documents.filter((document) => {
    const matchesSearch = document.name
      .toLowerCase()
      .includes(searchQuery.trim().toLowerCase());

    const matchesStatus =
      activeFilter === 'All' ||
      document.status === activeFilter;

    return matchesSearch && matchesStatus;
  });

  const completedCount = documents.filter(
    (document) => document.status === 'Completed',
  ).length;

  const processingCount = documents.filter(
    (document) => document.status === 'Processing',
  ).length;

  const failedCount = documents.filter(
    (document) => document.status === 'Failed',
  ).length;

  return (
    <MainLayout>
      <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-7 sm:px-8 lg:px-10 lg:py-9">

        {/* Page heading */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-[22px] font-semibold tracking-tight text-slate-900">
              My Documents
            </h1>

            <p className="mt-1 text-[14px] text-slate-500">
              Manage and organize all your documents in one place.
            </p>
          </div>

          <button
            type="button"
            className="flex items-center justify-center gap-2 rounded-lg bg-dm-primary px-4 py-2.5 text-[14px] font-medium text-white transition hover:bg-dm-primary/90"
          >
            <span className="material-symbols-outlined text-[18px]">
              upload_file
            </span>
            Upload Document
          </button>
        </div>

        {/* Statistics */}
        <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[
            {
              label: 'Total Documents',
              value: documents.length,
              icon: 'folder_open',
              color: 'text-dm-primary',
              bg: 'bg-dm-primary-container',
            },
            {
              label: 'Completed',
              value: completedCount,
              icon: 'check_circle',
              color: 'text-[#17633D]',
              bg: 'bg-[#D9FBE8]',
            },
            {
              label: 'Processing',
              value: processingCount,
              icon: 'pending',
              color: 'text-[#854D0E]',
              bg: 'bg-[#FFF2C7]',
            },
            {
              label: 'Failed',
              value: failedCount,
              icon: 'error',
              color: 'text-[#B42318]',
              bg: 'bg-[#FFE0DD]',
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-[#E5E6EA] bg-white p-4"
            >
              <div className="flex items-center justify-between">
                <p className="text-[12px] font-medium text-dm-on-surface-variant">
                  {stat.label}
                </p>

                <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${stat.bg} ${stat.color}`}>
                  <span className="material-symbols-outlined text-lg">
                    {stat.icon}
                  </span>
                </div>
              </div>

              <p className="mt-3 text-[22px] font-semibold text-dm-on-surface">
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        {/* Document library */}
        <section className="overflow-hidden rounded-xl border border-[#E5E6EA] bg-white">

          {/* Library heading */}
          <div className="flex flex-col gap-4 border-b border-[#E9E9ED] p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-[16px] font-semibold text-dm-on-surface">
                All Documents
              </h2>

              <p className="mt-1 text-[12px] text-dm-on-surface-variant">
                {filteredDocuments.length} of {documents.length} documents
              </p>
            </div>

            {/* Search */}
            <div className="relative w-full sm:max-w-xs">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[17px] text-[#777D87]">
                search
              </span>

              <input
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search documents..."
                aria-label="Search documents"
                className="w-full rounded-lg border border-[#DADCE0] bg-white py-2.5 pl-10 pr-3 text-[13px] text-[#30343B] placeholder:text-[#777D87] focus:border-dm-primary/40 focus:outline-none focus:ring-2 focus:ring-dm-primary/10"
              />
            </div>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap items-center gap-2 border-b border-[#E9E9ED] px-5 py-3">
            {filters.map((filter) => {
              const count =
                filter === 'All'
                  ? documents.length
                  : documents.filter(
                      (document) => document.status === filter,
                    ).length;

              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`rounded-lg px-3 py-2 text-[12px] font-medium transition ${
                    activeFilter === filter
                      ? 'bg-dm-primary text-white'
                      : 'bg-dm-surface-low text-dm-on-surface-variant hover:bg-dm-primary-container'
                  }`}
                >
                  {filter}
                  <span className="ml-1.5 opacity-70">
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <div className="min-w-[650px]">

              {/* Table header */}
              <div className="grid grid-cols-[minmax(0,1fr)_130px_120px_40px] items-center gap-4 bg-[#FAFAFC] px-5 py-3">
                <p className="text-[11px] font-semibold tracking-wide text-dm-on-surface-variant uppercase">
                  Document
                </p>

                <p className="text-[11px] font-semibold tracking-wide text-dm-on-surface-variant uppercase">
                  Date Added
                </p>

                <p className="text-[11px] font-semibold tracking-wide text-dm-on-surface-variant uppercase">
                  Status
                </p>

                <span />
              </div>

              {/* Table rows */}
              {filteredDocuments.length > 0 ? (
                filteredDocuments.map((document) => (
                  <DocumentRow
  key={document.id}
  name={document.name}
  date={document.date}
  status={document.status}
  onDelete={() =>
    setDocuments((current) =>
      current.filter(
        (item) => item.id !== document.id,
      ),
    )
  }
  onRename={(newName) =>
    setDocuments((current) =>
      current.map((item) =>
        item.id === document.id
          ? { ...item, name: newName }
          : item,
      ),
    )
  }
/>
                ))
              ) : (
                <div className="flex flex-col items-center gap-2 p-12 text-center">
                  <span className="material-symbols-outlined text-3xl text-slate-400">
                    folder_open
                  </span>

                  <p className="text-[14px] font-semibold text-dm-on-surface">
                    No documents found
                  </p>

                  <p className="text-[12px] text-dm-on-surface-variant">
                    Try changing your search or selected filter.
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>
    </MainLayout>
  );
}

export default Documents;
