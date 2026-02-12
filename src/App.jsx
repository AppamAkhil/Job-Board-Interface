
import { useState } from "react";
import JobCard from "./components/JobCard";
import Filters from "./components/Filters";
import jobsData from "./data/jobs";

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [locationFilter, setLocationFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");
  const [sortAZ, setSortAZ] = useState(false);

  const filteredJobs = jobsData
    .filter(job =>
      job.title.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .filter(job =>
      locationFilter === "All" || job.location === locationFilter
    )
    .filter(job =>
      typeFilter === "All" || job.type === typeFilter
    );

  const finalJobs = sortAZ
    ? [...filteredJobs].sort((a, b) => a.title.localeCompare(b.title))
    : filteredJobs;

  return (
    <div className="container">
      <h1>Job Listings</h1>
      <Filters
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        locationFilter={locationFilter}
        setLocationFilter={setLocationFilter}
        typeFilter={typeFilter}
        setTypeFilter={setTypeFilter}
        sortAZ={sortAZ}
        setSortAZ={setSortAZ}
      />
      {finalJobs.length === 0 ? (
  <div className="empty-state">
    <h2>No jobs found</h2>
    <p>Try adjusting your search or filters.</p>
  </div>
) : (
  <div className="grid">
    {finalJobs.map(job => (
      <JobCard key={job.id} job={job} searchTerm={searchTerm} />
    ))}
  </div>
)}

    </div>
  );
}

export default App;
