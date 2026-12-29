
import { useState } from 'react';
import type { DocumentStatus } from './DocumentCard';

type DocumentRowProps = {
  name: string;
  date: string;
  status: DocumentStatus;
  onDelete: () => void;
  onRename: (newName: string) => void;
};

type ActiveDialog = 'preview' | 'details' | 'delete' | 'rename' | null;

const statusStyles: Record<DocumentStatus, string> = {
  Completed: 'bg-[#D9FBE8] text-[#17633D]',
  Processing: 'bg-[#FFF2C7] text-[#854D0E]',
  Failed: 'bg-[#FFE0DD] text-[#B42318]',
};

const menuItems = [
  { label: 'Preview', icon: 'visibility', action: 'preview' },
  { label: 'Ask AI', icon: 'auto_awesome', action: 'ask-ai' },
  { label: 'View details', icon: 'info', action: 'details' },
  { label: 'Download', icon: 'download', action: 'download' },
  { label: 'Rename', icon: 'edit', action: 'rename' },
  { label: 'Move to folder', icon: 'drive_file_move', action: 'move' },
];

function DocumentRow({
  name,
  date,
  status,
  onDelete,
  onRename,
}: DocumentRowProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDialog, setActiveDialog] =
    useState<ActiveDialog>(null);
  const [notice, setNotice] = useState('');
  const [renameValue, setRenameValue] = useState(name);
  const [renameError, setRenameError] = useState('');

  const handleAction = (action: string) => {
    setMenuOpen(false);

    if (
      action === 'preview' ||
      action === 'details' ||
      action === 'delete'
    ) {
      setActiveDialog(action);
      return;
    }

    if (action === 'rename') {
      setRenameValue(name);
      setRenameError('');
      setActiveDialog('rename');
      return;
    }

    const messages: Record<string, string> = {
      'ask-ai': 'AI Assistant will be connected to this document later.',
      download: 'Document download will be available after file storage is connected.',
      move: 'Folder organization will be implemented later.',
    };

    setNotice(messages[action] ?? '');
  };

  const handleRename = () => {
    const trimmedName = renameValue.trim();

    if (!trimmedName) {
      setRenameError('Document name cannot be empty.');
      return;
    }

    if (trimmedName === name) {
      setActiveDialog(null);
      return;
    }

    onRename(trimmedName);
    setActiveDialog(null);
    setRenameError('');
  };

  return (
    <>
      <div className="grid grid-cols-[minmax(0,1fr)_130px_120px_40px] items-center gap-4 border-b border-[#E9E9ED] px-5 py-4 transition hover:bg-[#FAFAFC]">

        {/* Document name */}
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-dm-primary-container text-dm-primary">
            <span className="material-symbols-outlined text-xl">
              picture_as_pdf
            </span>
          </div>

          <div className="min-w-0">
            <p className="truncate text-[14px] font-medium text-dm-on-surface">
              {name}
            </p>
            <p className="mt-1 text-[12px] text-dm-on-surface-variant">
              PDF Document
            </p>
          </div>
        </div>

        {/* Date */}
        <p className="text-[12px] text-dm-on-surface-variant">
          {date}
        </p>

        {/* Status */}
        <div>
          <span className={`inline-flex rounded-full px-2.5 py-1 text-[12px] font-medium ${statusStyles[status]}`}>
            {status}
          </span>
        </div>

        {/* Actions menu */}
        <div className="relative flex justify-end">
          <button
            type="button"
            aria-label={`Actions for ${name}`}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-dm-on-surface-variant hover:bg-dm-surface-low"
          >
            <span className="material-symbols-outlined text-xl">
              more_vert
            </span>
          </button>

          {menuOpen && (
            <div className="absolute right-0 top-9 z-30 w-48 rounded-lg border border-dm-outline-variant/60 bg-white p-1.5 shadow-lg">
              {menuItems.map((item) => (
                <button
                  key={item.action}
                  type="button"
                  onClick={() => handleAction(item.action)}
                  className="flex w-full items-center gap-2.5 rounded-md px-3 py-2 text-left text-[12px] text-dm-on-surface-variant transition hover:bg-dm-surface-low hover:text-dm-on-surface"
                >
                  <span className="material-symbols-outlined text-[17px]">
                    {item.icon}
                  </span>
                  {item.label}
                </button>
              ))}

              <div className="my-1 border-t border-dm-outline-variant/50" />

              <button
                type="button"
                onClick={() => handleAction('delete')}
                className="flex w-full items-center gap-2.5 rounded-md px-3 py-2 text-left text-[12px] text-red-600 hover:bg-red-50"
              >
                <span className="material-symbols-outlined text-[17px]">
                  delete
                </span>
                Delete document
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Placeholder notice */}
      {notice && (
        <div className="fixed bottom-5 right-5 z-50 max-w-sm rounded-lg border border-dm-outline-variant bg-white px-4 py-3 text-[14px] text-dm-on-surface shadow-lg">
          <div className="flex items-start justify-between gap-4">
            <p>{notice}</p>
            <button
              type="button"
              onClick={() => setNotice('')}
              aria-label="Dismiss notification"
              className="text-dm-on-surface-variant hover:text-dm-on-surface"
            >
              <span className="material-symbols-outlined text-base">
                close
              </span>
            </button>
          </div>
        </div>
      )}

      {/* Dialogs */}
      {activeDialog && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4"
          onClick={() => setActiveDialog(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            {activeDialog === 'preview' && (
              <>
                <h3 className="text-[16px] font-semibold text-dm-on-surface">
                  Document Preview
                </h3>
                <p className="mt-1 text-[14px] text-dm-on-surface-variant">
                  {name}
                </p>
                <div className="mt-5 flex min-h-64 flex-col items-center justify-center rounded-lg border border-dm-outline-variant/60 bg-dm-surface-low p-8 text-center">
                  <span className="material-symbols-outlined text-4xl text-dm-primary">
                    picture_as_pdf
                  </span>
                  <p className="mt-3 text-[14px] font-medium text-dm-on-surface">
                    PDF preview
                  </p>
                  <p className="mt-1 text-[12px] text-dm-on-surface-variant">
                    The actual document viewer will be connected when file storage is ready.
                  </p>
                </div>
              </>
            )}

            {activeDialog === 'details' && (
              <>
                <h3 className="text-[16px] font-semibold text-dm-on-surface">
                  Document Details
                </h3>

                <div className="mt-5 space-y-4">
                  <div>
                    <p className="text-[12px] text-dm-on-surface-variant">
                      File name
                    </p>
                    <p className="mt-1 text-[14px] font-medium text-dm-on-surface">
                      {name}
                    </p>
                  </div>

                  <div>
                    <p className="text-[12px] text-dm-on-surface-variant">
                      File type
                    </p>
                    <p className="mt-1 text-[14px] text-dm-on-surface">
                      PDF
                    </p>
                  </div>

                  <div>
                    <p className="text-[12px] text-dm-on-surface-variant">
                      Date added
                    </p>
                    <p className="mt-1 text-[14px] text-dm-on-surface">
                      {date}
                    </p>
                  </div>

                  <div>
                    <p className="text-[12px] text-dm-on-surface-variant">
                      Processing status
                    </p>
                    <span className={`mt-1 inline-flex rounded-full px-2.5 py-1 text-[12px] font-medium ${statusStyles[status]}`}>
                      {status}
                    </span>
                  </div>
                </div>
              </>
            )}

            {activeDialog === 'rename' && (
              <>
                <h3 className="text-[16px] font-semibold text-dm-on-surface">
                  Rename document
                </h3>

                <p className="mt-1 text-[14px] text-dm-on-surface-variant">
                  Enter a new name for this document.
                </p>

                <input
                  type="text"
                  value={renameValue}
                  onChange={(event) => {
                    setRenameValue(event.target.value);
                    setRenameError('');
                  }}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter') handleRename();
                  }}
                  autoFocus
                  className="mt-5 w-full rounded-lg border border-dm-outline-variant px-3 py-2.5 text-[14px] text-dm-on-surface outline-none focus:border-dm-primary focus:ring-2 focus:ring-dm-primary/10"
                />

                {renameError && (
                  <p className="mt-2 text-[12px] text-red-600">
                    {renameError}
                  </p>
                )}
              </>
            )}

            {activeDialog === 'delete' && (
              <>
                <h3 className="text-[16px] font-semibold text-dm-on-surface">
                  Delete document?
                </h3>

                <p className="mt-2 text-[14px] text-dm-on-surface-variant">
                  Are you sure you want to delete "{name}"?
                </p>

                <p className="mt-2 text-[12px] text-dm-on-surface-variant">
                  This removes the document from the current sample list.
                </p>
              </>
            )}

            <div className="mt-6 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setActiveDialog(null)}
                className="rounded-lg border border-dm-outline-variant px-3 py-2 text-[12px] font-medium text-dm-on-surface hover:bg-dm-surface-low"
              >
                {activeDialog === 'delete' ? 'Cancel' : 'Close'}
              </button>

              {activeDialog === 'rename' && (
                <button
                  type="button"
                  onClick={handleRename}
                  className="rounded-lg bg-dm-primary px-3 py-2 text-[12px] font-medium text-white hover:bg-dm-primary/90"
                >
                  Save changes
                </button>
              )}

              {activeDialog === 'delete' && (
                <button
                  type="button"
                  onClick={onDelete}
                  className="rounded-lg bg-red-600 px-3 py-2 text-[12px] font-medium text-white hover:bg-red-700"
                >
                  Delete
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default DocumentRow;
