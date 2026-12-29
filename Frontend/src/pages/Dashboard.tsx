
import UploadSection from '../components/UploadSection';
import DocumentList from '../components/DocumentList';
import MainLayout from '../components/MainLayout';

function Dashboard() {
  return (
    <MainLayout>
      <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-7 sm:px-8 lg:px-10 lg:py-9">
        <div className="mb-7">
        
        <h1 className="text-[19px] font-semibold tracking-tight text-slate-900 sm:text-[22px]">
            Welcome, Yasmin!
          </h1>
          <p className="mt-1 text-[13px] text-slate-500">
            Your documents, organized and ready when you need them.
          </p>
        </div>

        <UploadSection />
        <DocumentList />
      </main>
    </MainLayout>
  );
}

export default Dashboard;
