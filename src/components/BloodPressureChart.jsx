import { Line } from "react-chartjs-2";
import {
Chart as ChartJS,
CategoryScale,
LinearScale,
PointElement,
LineElement,
Tooltip,
Legend
} from "chart.js";

ChartJS.register(
CategoryScale,
LinearScale,
PointElement,
LineElement,
Tooltip,
Legend
);

function BloodPressureChart({ history }) {

if (!history || history.length === 0) return null;

const last6 = history.slice(-6);

const labels = last6.map((item) => item.month);

const systolic = last6.map(
(item) => item.blood_pressure.systolic.value
);

const diastolic = last6.map(
(item) => item.blood_pressure.diastolic.value
);

const data = {
labels,
datasets: [
{
label: "Systolic",
data: systolic,
borderColor: "#ff5ea8",
backgroundColor: "#ff5ea8",
tension: 0.4
},
{
label: "Diastolic",
data: diastolic,
borderColor: "#6b5cff",
backgroundColor: "#6b5cff",
tension: 0.4
}
]
};

const options = {
responsive: true,
plugins: {
legend: {
position: "top"
}
}
};

return <Line data={data} options={options} />;
}

export default BloodPressureChart;
