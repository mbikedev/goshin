export default function GoogleMap({ className }: { className?: string }) {
  const query = encodeURIComponent(
    "Sporthal Rozebroeken, Victor Braeckmanlaan 180, 9040 Sint-Amandsberg",
  );

  return (
    <iframe
      title="Locatie Judoclub Goshin"
      src={`https://www.google.com/maps?q=${query}&output=embed`}
      className={className}
      style={{ border: 0 }}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
    />
  );
}
