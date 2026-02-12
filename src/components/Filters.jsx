
function Filters({
  searchTerm,
  setSearchTerm,
  locationFilter,
  setLocationFilter,
  typeFilter,
  setTypeFilter,
  sortAZ,
  setSortAZ
}) {
  return (
    <div className="filters">
      <input
        type="text"
        placeholder="Search job title..."
        value={searchTerm}
        onChange={e => setSearchTerm(e.target.value)}
      />

      <select value={locationFilter} onChange={e => setLocationFilter(e.target.value)}>
        <option value="All">All Locations</option>
        <option value="Remote">Remote</option>
        <option value="On-site">On-site</option>
      </select>

      <select value={typeFilter} onChange={e => setTypeFilter(e.target.value)}>
        <option value="All">All Types</option>
        <option value="Internship">Internship</option>
        <option value="Full-time">Full-time</option>
      </select>

      <label>
        <input
          type="checkbox"
          checked={sortAZ}
          onChange={() => setSortAZ(!sortAZ)}
        />
        Sort A–Z
      </label>
    </div>
  );
}

export default Filters;
