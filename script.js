let students = [];

function registerStudent(){

    let name = document.getElementById("name").value;
    let roll = document.getElementById("roll").value;
    let gender = document.getElementById("gender").value;
    let department = document.getElementById("department").value;
    let event = document.getElementById("event").value;

    if(name=="" || roll=="" || gender=="" || department=="" || event==""){
        alert("Please fill all fields.");
        return;
    }

    students.push({
        name,
        roll,
        gender,
        department,
        event
    });

    displayStudents();

    document.getElementById("name").value="";
    document.getElementById("roll").value="";
    document.getElementById("gender").value="";
    document.getElementById("department").value="";
    document.getElementById("event").value="";
}

function displayStudents(){

    let tbody = document.querySelector("#studentTable tbody");

    tbody.innerHTML = "";

    students.forEach(function(student){

        tbody.innerHTML += `
        <tr>
            <td>${student.name}</td>
            <td>${student.roll}</td>
            <td>${student.gender}</td>
            <td>${student.department}</td>
            <td>${student.event}</td>
        </tr>
        `;

    });

}