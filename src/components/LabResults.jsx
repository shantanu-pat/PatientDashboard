function LabResults({ labs }) {
if (!labs || labs.length === 0) return null;

return ( <div className="card"> <h3>Lab Results</h3>


  {labs.map((lab, index) => (
    <div key={index} className="lab-item">
      <span>{lab.name}</span>
      <span className="download">⬇</span>
    </div>
  ))}
</div>


);
}

export default LabResults;
