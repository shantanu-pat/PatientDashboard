function PatientCard({ patient }) {
  return (
    <div>
      <h2>{patient.name}</h2>
      <p>Age: {patient.age}</p>
      <p>Gender: {patient.gender}</p>
    </div>
  );
}

export default PatientCard;