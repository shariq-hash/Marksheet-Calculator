function calculate() {
  let chem = parseFloat(document.getElementById("chem").value) || 0;
  let math = parseFloat(document.getElementById("math").value) || 0;
  let comp = parseFloat(document.getElementById("comp").value) || 0;
  let eng = parseFloat(document.getElementById("eng").value) || 0;
  let phy = parseFloat(document.getElementById("phy").value) || 0;

  let total = chem + math + comp + eng + phy;
  let percentage = (total / 500) * 100;
  let grade = "";
  
  let subjects = { Chemistry: chem, Math: math, Computer: comp, English: eng, Physics: phy };
  let subjectResults = "";

  for (let subject in subjects) {
    if (subjects[subject] >= 30) {
      subjectResults += `${subject}: Pass (${subjects[subject]})<br>`;
    } else {
      subjectResults += `${subject}: Fail (${subjects[subject]})<br>`;
    }
  }



  if (percentage >= 80) {
    grade = "A+";
  } else if (percentage >= 70) {
    grade = "A";
  } else if (percentage >= 60) {
    grade = "B";
  } else if (percentage >= 50) {
    grade = "C";
  } else if (percentage >= 40) {
    grade = "D";
  } else {
    grade = "Fail";
  }

  document.getElementById("result").innerHTML =
    `${subjectResults}<br>
     Total Marks: ${total} / 500 <br>
     Percentage: ${percentage.toFixed(2)}% <br>
     Grade: ${grade}`;
}

