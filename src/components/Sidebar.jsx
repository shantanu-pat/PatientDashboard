function Sidebar({ patients, selectedPatient, onSelect }) {
  return (
    <div className="sidebar">
      <h3>Patients</h3>

      {patients.map((p, index) => (
        <div
          key={index}
          onClick={() => onSelect(p)}
          className={`patient-card ${
            selectedPatient.name === p.name ? "active" : ""
          }`}
        >
          <img src={p.image} className="patient-avatar" />

          <div>
            <strong>{p.name}</strong>
            <div style={{ fontSize: "13px", color: "#555" }}>
              Gender: {p.gender}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Sidebar;