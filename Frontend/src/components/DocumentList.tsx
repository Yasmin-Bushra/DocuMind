import { Link } from 'react-router-dom';

const recentDocuments = [
  { id: 1, name: 'Employment Contract.pdf', date: 'Dec 28, 2026' },
  { id: 2, name: 'Business Proposal.pdf', date: 'Dec 28, 2026' },
  { id: 3, name: 'Financial Report.pdf', date: 'Dec 24, 2026' },
  { id: 4, name: 'Project Requirements.pdf', date: 'Dec 22, 2026' },
];

function DocumentList() {
  return (
    <section aria-labelledby="recent-docs-heading" className="mt-9">
      <div className="mb-3 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <h2
            id="recent-docs-heading"
            className="text-[16px] font-semibold tracking-tight text-dm-on-surface"
          >
            Recent Documents
          </h2>

          <span className="rounded-full bg-dm-secondary-container px-2 py-0.5 text-[12px] font-medium text-dm-on-secondary-container">
            {recentDocuments.length}
          </span>
        </div>

        <Link
          to="/documents"
          className="text-[13px] font-medium text-dm-primary transition-colors hover:text-dm-primary-hover"
        >
          View all
        </Link>
      </div>

      <div className="overflow-hidden rounded-xl border border-[#DADCE0] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
        {recentDocuments.map((document, index) => (
          <Link
            key={document.id}
            to="/documents"
            className={`flex items-center justify-between gap-4 px-4 py-3 transition-colors hover:bg-dm-surface-low ${
              index > 0 ? 'border-t border-[#E9E9ED]' : ''
            }`}
          >
            <span className="truncate text-[14px] font-medium text-dm-on-surface">
              {document.name}
            </span>

            <span className="shrink-0 text-[12px] text-dm-on-surface-variant">
              {document.date}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default DocumentList;
