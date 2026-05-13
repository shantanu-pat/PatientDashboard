import BloodPressureChart from "./BloodPressureChart";
import DiagnosticList from "./DiagnosticList";

function MainContent({ patient }) {

const history = patient.diagnosis_history || [];
const diagnostics = patient.diagnostic_list || [];

const latest = history[history.length - 1] || {};

return ( <div className="main">


  <div className="card">
    <h2>Diagnosis History</h2>
    <BloodPressureChart history={history} />
  </div>

  <div className="vitals">

    <div className="vital-card blue">
      <h4>Respiratory Rate</h4>
      <p>{latest.respiratory_rate?.value} bpm</p>
    </div>

    <div className="vital-card pink">
      <h4>Temperature</h4>
      <p>{latest.temperature?.value} °F</p>
    </div>

    <div className="vital-card red">
      <h4>Heart Rate</h4>
      <p>{latest.heart_rate?.value} bpm</p>
    </div>

  </div>

  <DiagnosticList list={diagnostics} />

</div>


);
}

export default MainContent;
