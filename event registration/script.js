let studentData = [];
let exitedStudents = 0;

document.getElementById("registrationForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const rollno = document.getElementById("rollno").value.trim();
  const department = document.getElementById("department").value.trim();
  const eventType = document.getElementById("eventType").value;
  const topic = document.getElementById("topic").value;
  const entryTime = document.getElementById("entryTime").value;
  const exitTime = document.getElementById("exitTime").value;

  if (!name || !rollno || !department || !eventType || !entryTime || !exitTime) {
    alert("कृपया सर्व आवश्यक माहिती भरा.");
    return;
  }

  if (entryTime >= exitTime) {
    alert("Exit time हे Entry time पेक्षा नंतर असावं.");
    return;
  }

  studentData.push({ name, rollno, department, eventType, topic, entryTime, exitTime });
  localStorage.setItem("students", JSON.stringify(studentData));

  alert(`Entry successful! Total entries: ${studentData.length}`);
  document.getElementById("registrationForm").reset();
});

document.getElementById("exitBtn").addEventListener("click", function() {
  exitedStudents++;

  if (exitedStudents === studentData.length && studentData.length > 0) {
    const allData = JSON.parse(localStorage.getItem("students"));
    let output = "<h3>All Student Data:</h3><table border='1' cellpadding='5'><tr><th>Name</th><th>Roll No</th><th>Dept</th><th>Event</th><th>Topic</th><th>Entry</th><th>Exit</th></tr>";
    allData.forEach(s => {
      output += `<tr>
        <td>${s.name}</td>
        <td>${s.rollno}</td>
        <td>${s.department}</td>
        <td>${s.eventType}</td>
        <td>${s.topic}</td>
        <td>${s.entryTime}</td>
        <td>${s.exitTime}</td>
      </tr>`;
    });
    output += "</table>";
    document.getElementById("confirmation").innerHTML = output;
    document.getElementById("confirmation").classList.remove("hidden");
  } else {
    alert(`Exit recorded. Remaining: ${studentData.length - exitedStudents}`);
  }
});