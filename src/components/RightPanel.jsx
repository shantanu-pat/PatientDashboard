function RightPanel({ patient }) {
const labs = patient.lab_results || [];

return ( <div className="right-panel">


  <img
    src={patient.image}
    alt={patient.name}
    style={{
      width: "120px",
      height: "120px",
      borderRadius: "50%",
      objectFit: "cover",
      marginBottom: "15px"
    }}
  />

  <h2>{patient.name}</h2>

  <p><strong>DOB:</strong> {patient.date_of_birth}</p>
  <p><strong>Gender:</strong> {patient.gender}</p>
  <p><strong>Contact:</strong> {patient.phone_number}</p>
  <p><strong>Insurance:</strong> {patient.insurance_type}</p>

  <button className="info-btn">Show All Information</button>

  <div className="lab-card">
    <h3>Lab Results</h3>

    {labs.map((lab, index) => (
      <div key={index} className="lab-row">
        <span>{lab}</span>
        <span className="download">⬇</span>
      </div>
    ))}
  </div>

</div>


);
}

export default RightPanel;
