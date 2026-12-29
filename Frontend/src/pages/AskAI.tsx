
import { useState } from 'react';
import MainLayout from '../components/MainLayout';

type Message = {
  id: number;
  role: 'user' | 'assistant';
  content: string;
};

const sampleDocuments = [
  'Employment Contract.pdf',
  'Business Proposal.pdf',
  'Financial Report.pdf',
  'Project Requirements.pdf',
];

const suggestedQuestions = [
  'Summarize my document',
  'Find important dates and deadlines',
  'What are the key requirements?',
];

function AskAI() {
  const [selectedDocument, setSelectedDocument] = useState('All Documents');
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);

  const sendMessage = () => {
    const trimmedMessage = message.trim();

    if (!trimmedMessage) return;

    setMessages((current) => [
      ...current,
      {
        id: Date.now(),
        role: 'user',
        content: trimmedMessage,
      },
    ]);

    setMessage('');
  };

  const handleNewChat = () => {
    setMessages([]);
    setMessage('');
  };

  return (
    <MainLayout>
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-5 py-7 sm:px-8 lg:px-10 lg:py-9">

        {/* Page heading */}
        <div className="mb-7">
          <h1 className="text-[19px] font-semibold tracking-tight text-slate-900 sm:text-[22px]">
            Ask AI
          </h1>
          <p className="mt-1 text-[13px] text-slate-500">
            Get answers and insights from your documents.
          </p>
        </div>

        {/* Document selector */}
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-[13px] font-semibold text-slate-800">
              Your conversation
            </p>
            <p className="mt-1 text-[12px] text-slate-500">
              Choose which documents AI should use.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <div className="relative flex-1 sm:flex-none">
              <select
                value={selectedDocument}
                onChange={(event) => setSelectedDocument(event.target.value)}
                className="w-full appearance-none rounded-lg border border-slate-200 bg-white py-2.5 pl-3 pr-9 text-[13px] text-slate-700 outline-none transition focus:border-dm-primary/40 focus:ring-2 focus:ring-dm-primary/10 sm:w-64"
              >
                <option value="All Documents">All Documents</option>
                {sampleDocuments.map((document) => (
                  <option key={document} value={document}>
                    {document}
                  </option>
                ))}
              </select>

              <span className="material-symbols-outlined pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[18px] text-slate-500">
                expand_more
              </span>
            </div>

            <button
              type="button"
              onClick={handleNewChat}
              className="flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-[12px] font-medium text-slate-600 transition hover:bg-slate-50"
            >
              <span className="material-symbols-outlined text-[16px]">
                add
              </span>
              <span className="hidden sm:inline">New Chat</span>
            </button>
          </div>
        </div>

        {/* Chat workspace */}
        <section className="flex min-h-[520px] flex-1 flex-col overflow-hidden rounded-xl border border-slate-200/80 bg-white">

          {/* Conversation header */}
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-3.5">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-dm-primary-container text-dm-primary">
                <span className="material-symbols-outlined text-[17px]">
                  auto_awesome
                </span>
              </div>

              <div>
                <p className="text-[13px] font-semibold text-slate-800">
                  DocuMind AI
                </p>
                <p className="text-[11px] text-slate-400">
                  {selectedDocument}
                </p>
              </div>
            </div>

            <span className="text-[11px] text-slate-400">
              {messages.length > 0
                ? `${messages.length} messages`
                : 'New conversation'}
            </span>
          </div>

          {/* Conversation messages */}
          <div className="flex flex-1 flex-col gap-5 overflow-y-auto p-5 sm:p-7">

            {messages.length === 0 ? (
              <div className="m-auto flex w-full max-w-xl flex-col items-center py-10 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-dm-primary-container text-dm-primary">
                  <span className="material-symbols-outlined text-2xl">
                    auto_awesome
                  </span>
                </div>

                <h2 className="mt-4 text-[16px] font-semibold text-slate-900">
                  What would you like to know?
                </h2>

                <p className="mt-2 max-w-md text-[13px] leading-5 text-slate-500">
                  Ask questions about your documents, find specific information,
                  or get a quick summary without reading everything.
                </p>

                <div className="mt-7 w-full">
                  <p className="mb-3 text-left text-[12px] font-medium text-slate-500">
                    Suggested questions
                  </p>

                  <div className="grid gap-2 sm:grid-cols-2">
                    {suggestedQuestions.map((question) => (
                      <button
                        key={question}
                        type="button"
                        onClick={() => setMessage(question)}
                        className="rounded-lg border border-slate-200 px-3 py-3 text-left text-[12px] text-slate-600 transition hover:border-dm-primary/30 hover:bg-dm-primary-container/40 hover:text-dm-primary"
                      >
                        {question}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              messages.map((item) => (
                <div
                  key={item.id}
                  className={`flex items-start gap-2.5 ${
                    item.role === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  {item.role === 'assistant' && (
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-dm-primary-container text-dm-primary">
                      <span className="material-symbols-outlined text-[17px]">
                        auto_awesome
                      </span>
                    </div>
                  )}

                  <div
                    className={`max-w-[85%] rounded-xl px-4 py-3 text-[13px] leading-5 ${
                      item.role === 'user'
                        ? 'bg-dm-primary text-white'
                        : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {item.content}
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Message input */}
          <div className="border-t border-slate-100 p-4 sm:p-5">
            <form
              onSubmit={(event) => {
                event.preventDefault();
                sendMessage();
              }}
              className="flex items-end gap-2 rounded-lg border border-slate-200 bg-white p-2 focus-within:border-dm-primary/40 focus-within:ring-2 focus-within:ring-dm-primary/10"
            >
              <textarea
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' && !event.shiftKey) {
                    event.preventDefault();
                    sendMessage();
                  }
                }}
                rows={1}
                placeholder="Ask anything about your documents..."
                className="max-h-28 min-h-9 flex-1 resize-none bg-transparent px-2 py-2 text-[13px] text-slate-700 outline-none placeholder:text-slate-400"
              />

              <button
                type="submit"
                disabled={!message.trim()}
                aria-label="Send message"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-dm-primary text-white transition hover:bg-dm-primary/90 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <span className="material-symbols-outlined text-[18px]">
                  arrow_upward
                </span>
              </button>
            </form>

            <p className="mt-2 text-center text-[11px] text-slate-400">
              AI answers will be grounded in your selected documents once connected.
            </p>
          </div>
        </section>
      </main>
    </MainLayout>
  );
}

export default AskAI;
