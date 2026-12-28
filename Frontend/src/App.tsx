import DocumentCard from './components/DocumentCard';

function App() {
  return (
    <div>
      <h1>Welcome to DocuMind</h1>

      <DocumentCard name="Contract.pdf" status="Completed" />
      <DocumentCard name="Report.pdf" status="Processing" />
      <DocumentCard name="Invoice.pdf" status="Failed" />
    </div>
  );
}

export default App;