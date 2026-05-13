import { useEffect, useState } from "react";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import MainContent from "./components/MainContent";
import RightPanel from "./components/RightPanel";
import { fetchPatients } from "./services/api";

function App() {
const [patients, setPatients] = useState([]);
const [selectedPatient, setSelectedPatient] = useState(null);
const [jessica, setJessica] = useState(null);

useEffect(() => {
async function load() {
const data = await fetchPatients();


  const images = {
"Emily Williams": "/images/layer8.png",
"Ryan Johnson": "/images/layer1.png",
"Brandon Mitchell": "/images/layer3.png",
"Jessica Taylor": "/images/layer2.png",
"Samantha Johnson": "/images/layer6.png",
"Ashley Martinez": "/images/layer12.png",
"Olivia Brown": "/images/layer10.png",
"Tyler Davis": "/images/layer9.png",
"Kevin Anderson": "/images/layer4.png",
"Nathan Evans": "/images/layer7.png",
"Dylan Thompson": "/images/layer5.png",
"Mike Nolan": "/images/layer11.png"
};


  const updated = data.map((p) => ({
    ...p,
    image: images[p.name]
  }));

  setPatients(updated);

  const j = updated.find((p) => p.name === "Jessica Taylor");
  setJessica(j);
  setSelectedPatient(j);
}

load();


}, []);

if (!selectedPatient || !jessica) {
return <p>Loading...</p>;
}

return ( <div className="app"> <Header />


  <Sidebar
    patients={patients}
    selectedPatient={selectedPatient}
    onSelect={setSelectedPatient}
  />

  <MainContent patient={selectedPatient} />

  <RightPanel patient={jessica} />
</div>


);
}

export default App; 
