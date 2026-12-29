import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';

export type DocumentStatus = 'Completed' | 'Processing' | 'Failed';

type DocumentCardProps = {
  name: string;
  date: string;
  status: DocumentStatus;
  onDelete?: () => void;
};

type MenuAction = 'preview' | 'ask-ai' | 'download' | 'retry' | 'delete';

type ActiveDialog = 'preview' | 'delete' | null;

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

const placeholderMessages: Record<Exclude<MenuAction, 'preview' | 'delete'>, string> = {
  'ask-ai': 'Ask AI is a placeholder — document Q&A is not connected yet.',
  download: 'Summary download is a placeholder — no file is generated yet.',
  retry: 'Retry indexing is a placeholder — no backend is connected yet.',
};

function DocumentCard({ name, date, status, onDelete }: DocumentCardProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [dropUp, setDropUp] = useState(false);
  const [activeDialog, setActiveDialog] = useState<ActiveDialog>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const menuRef = useRef<HTMLDivElement>(null);
  const menuDropdownRef = useRef<HTMLDivElement>(null);
  const dialogId = useId();

  const menuItems: Array<{
    action: MenuAction;
    label: string;
    danger?: boolean;
  }> = [
    { action: 'preview', label: 'Preview document' },
    ...(status === 'Completed'
      ? [{ action: 'ask-ai' as const, label: 'Ask AI' }]
      : []),
    { action: 'download', label: 'Download summary' },
    ...(status === 'Failed'
      ? [{ action: 'retry' as const, label: 'Retry indexing' }]
      : []),
    { action: 'delete', label: 'Delete document', danger: true },
  ];

  // Close the menu on outside click or Escape.
  useEffect(() => {
    if (!isMenuOpen) {
      return;
    }

    function handlePointerDown(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    }

    document.addEventListener('mousedown', handlePointerDown);
    return () => document.removeEventListener('mousedown', handlePointerDown);
  }, [isMenuOpen]);

  useEffect(() => {
    if (!isMenuOpen && !activeDialog) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
        setActiveDialog(null);
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isMenuOpen, activeDialog]);

  // Flip the dropdown above the button when there isn't room below.
  useLayoutEffect(() => {
    if (!isMenuOpen) {
      return;
    }

    function reposition() {
      const anchor = menuRef.current;
      const dropdown = menuDropdownRef.current;
      if (!anchor || !dropdown) {
        return;
      }

      const anchorRect = anchor.getBoundingClientRect();
      const menuHeight = dropdown.offsetHeight;
      const gap = 8;
      const padding = 12;
      const spaceBelow = window.innerHeight - anchorRect.bottom - gap - padding;
      const spaceAbove = anchorRect.top - gap - padding;

      setDropUp(menuHeight > spaceBelow && spaceAbove > spaceBelow);
    }

    reposition();
    window.addEventListener('resize', reposition);
    window.addEventListener('scroll', reposition, true);
    return () => {
      window.removeEventListener('resize', reposition);
      window.removeEventListener('scroll', reposition, true);
    };
  }, [isMenuOpen]);

  function handleAction(action: MenuAction) {
    setIsMenuOpen(false);
    setNotice(null);

    switch (action) {
      case 'preview':
        setActiveDialog('preview');
        break;
      case 'delete':
        setActiveDialog('delete');
        break;
      default:
        setNotice(placeholderMessages[action]);
        break;
    }
  }

  function handleDelete() {
    setActiveDialog(null);
    onDelete?.();
  }

  return (
    <>
      <article className="flex flex-col justify-between gap-3.5 rounded-xl border border-[#DADCE0] bg-white p-3.5 shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition duration-200 hover:-translate-y-px hover:border-[#C9CBD0] hover:shadow-[0_4px_12px_rgba(16,24,40,0.05)]">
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
              className="truncate text-[14px] font-semibold text-dm-on-surface"
              title={name}
            >
              {name}
            </h3>

            <p className="mt-1 text-[12px] text-dm-on-surface-variant">
              Uploaded {date}
            </p>
          </div>

          <div ref={menuRef} className="relative shrink-0">
            <button
              type="button"
              aria-label={`More options for ${name}`}
              aria-haspopup="menu"
              aria-expanded={isMenuOpen}
              onClick={(event) => {
                event.stopPropagation();
                setIsMenuOpen((open) => !open);
              }}
              className={`flex h-7 w-7 items-center justify-center rounded-md transition-colors ${
                isMenuOpen
                  ? 'bg-dm-surface-low text-dm-on-surface ring-1 ring-[#E4E7EC]/80'
                  : 'text-dm-on-surface-variant hover:bg-dm-surface-low'
              }`}
            >
              <span className="material-symbols-outlined text-[14px]">
                more_horiz
              </span>
            </button>

            {isMenuOpen && (
              <div
                ref={menuDropdownRef}
                role="menu"
                aria-label={`Options for ${name}`}
                onClick={(event) => event.stopPropagation()}
                className={`absolute right-0 z-20 w-44 max-w-[calc(100vw-1.5rem)] rounded-xl border border-[#E4E7EC] bg-white p-1 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-4px_rgba(16,24,40,0.10)] ring-1 ring-black/[0.02] ${
                  dropUp
                    ? 'dm-menu dm-menu-up bottom-full mb-2'
                    : 'dm-menu top-full mt-2'
                }`}
              >
                {menuItems.map((item) => (
                  <button
                    key={item.action}
                    type="button"
                    role="menuitem"
                    onClick={(event) => {
                      event.stopPropagation();
                      handleAction(item.action);
                    }}
                    className={`flex w-full items-center rounded-lg px-3 py-1.5 text-left text-[13px] transition-colors duration-150 ${
                      item.danger
                        ? 'text-[#B42318] hover:bg-[#FEF3F2] hover:text-[#912018]'
                        : 'text-dm-on-surface hover:bg-dm-surface-low'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Status */}
        <div className="flex items-center justify-between border-t border-[#E9E9ED] pt-3">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[12px] font-medium ${statusStyles[status].badge}`}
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

        {notice && (
          <div
            role="status"
            className="flex items-start justify-between gap-2 rounded-lg border border-[#E5E7EB] bg-dm-surface-low px-3 py-2 text-[12px] text-dm-on-surface-variant"
          >
            <span>{notice}</span>
            <button
              type="button"
              aria-label="Dismiss message"
              onClick={() => setNotice(null)}
              className="shrink-0 rounded text-dm-on-surface-variant transition-colors hover:text-dm-on-surface"
            >
              <span className="material-symbols-outlined text-[14px]">
                close
              </span>
            </button>
          </div>
        )}
      </article>

      {activeDialog && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C1F24]/25 p-4"
          onClick={() => setActiveDialog(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={`${dialogId}-title`}
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-sm rounded-xl border border-[#E4E7EC] bg-white p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_12px_32px_-4px_rgba(16,24,40,0.12)] ring-1 ring-black/[0.02]"
          >
            {activeDialog === 'preview' ? (
              <>
                <div className="flex items-start justify-between gap-3">
                  <h4
                    id={`${dialogId}-title`}
                    className="text-[16px] font-semibold text-dm-on-surface"
                  >
                    Document preview
                  </h4>
                  <button
                    type="button"
                    aria-label="Close preview"
                    onClick={() => setActiveDialog(null)}
                    className="rounded-md p-0.5 text-dm-on-surface-variant transition-colors hover:bg-dm-surface-low"
                  >
                    <span className="material-symbols-outlined text-[16px]">
                      close
                    </span>
                  </button>
                </div>

                <p className="mt-1 truncate text-[13px] font-medium text-dm-on-surface-variant">
                  {name}
                </p>

                <div className="mt-4 flex flex-col items-center justify-center rounded-lg border border-[#E9E9ED] bg-dm-surface-low px-4 py-10 text-center">
                  <span className="material-symbols-outlined text-2xl text-dm-on-surface-variant opacity-60">
                    picture_as_pdf
                  </span>
                  <p className="mt-2 text-[13px] font-medium text-dm-on-surface">
                    Preview placeholder
                  </p>
                  <p className="mt-1 text-[12px] text-dm-on-surface-variant">
                    Document viewing is not connected yet.
                  </p>
                </div>

                <div className="mt-4 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setActiveDialog(null)}
                    className="rounded-lg bg-dm-primary px-3.5 py-1.5 text-[13px] font-medium text-dm-on-primary transition-colors hover:bg-dm-primary-hover"
                  >
                    Close
                  </button>
                </div>
              </>
            ) : (
              <>
                <h4
                  id={`${dialogId}-title`}
                  className="text-[16px] font-semibold text-dm-on-surface"
                >
                  Delete document?
                </h4>
                <p className="mt-2 text-[13px] text-dm-on-surface-variant">
                  <span className="font-medium text-dm-on-surface">{name}</span>{' '}
                  will be removed from the current list. This is a frontend-only
                  action.
                </p>

                <div className="mt-5 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveDialog(null)}
                    className="rounded-lg border border-dm-outline-variant px-3.5 py-1.5 text-[13px] font-medium text-dm-on-surface transition-colors hover:bg-dm-surface-low"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleDelete}
                    className="rounded-lg bg-dm-primary px-3.5 py-1.5 text-[13px] font-medium text-dm-on-primary transition-colors hover:bg-dm-primary-hover"
                  >
                    Delete
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}

export default DocumentCard;
