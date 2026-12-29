import Sidebar from '../components/Sidebar';
import UploadSection from '../components/UploadSection';
import DocumentList from '../components/DocumentList';
import Header from '../components/Header';

function Dashboard() {
  return (
    <div className="min-h-screen bg-[#FAFAFC]">
      <div className="flex min-h-screen flex-col lg:flex-row">
        <Sidebar />

        <div className="flex min-w-0 flex-1 flex-col">
          <Header />

          <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-7 sm:px-8 lg:px-10 lg:py-9">
            <div className="mb-7">
              <h1 className="text-lg font-semibold tracking-tight text-slate-900 sm:text-xl">
                Welcome to DocuMind
              </h1>
              <p className="mt-1 text-[13px] text-slate-500">
                Your documents, organized and ready when you need them.
              </p>
            </div>

            <UploadSection />
            <DocumentList />
          </main>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
