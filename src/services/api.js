export const fetchPatients = async () => {
  const username = "coalition";
  const password = "skills-test";

  const res = await fetch("https://fedskillstest.coalitiontechnologies.workers.dev/", {
    headers: {
      Authorization: "Basic " + btoa(username + ":" + password)
    }
  });
  
  return res.json();
};