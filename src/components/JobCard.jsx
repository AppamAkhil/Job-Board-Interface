
function highlightText(text, keyword) {
  if (!keyword) return text;
  const regex = new RegExp(`(${keyword})`, "gi");
  return text.split(regex).map((part, i) =>
    part.toLowerCase() === keyword.toLowerCase()
      ? <mark key={i}>{part}</mark>
      : part
  );
}

function JobCard({ job, searchTerm }) {
  return (
    <div className="card">
      <h3>{highlightText(job.title, searchTerm)}</h3>
      <p>{job.company}</p>
      <p>{job.location}</p>
      <span className={`badge ${job.type === "Internship" ? "internship" : "fulltime"}`}>
  {job.type}
</span>
    </div>
  );
}

export default JobCard;
