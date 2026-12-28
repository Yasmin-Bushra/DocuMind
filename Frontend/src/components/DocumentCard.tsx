type DocumentCardProps = {
  name: string;
  status: string;
};

function DocumentCard({ name, status }: DocumentCardProps) {
  return (
    <div className="document-card">
      <h3>{name}</h3>
      <p>Status: {status}</p>
    </div>
  );
}

export default DocumentCard;