document.addEventListener("DOMContentLoaded", function () {

    let doctors = {
        harish: {
            name: "Dr. Harish",
            desig: "Senior Consultant",
            img: "./doctor/d1.jpg"
        },
        saranya: {
            name: "Dr. Saranya",
            desig: "Senior Consultant",
            img: "./doctor/d6.jpg"
        },
        abinaya: {
            name: "Dr. Abinaya",
            desig: "Senior Consultant",
            img: "./doctor/d3.jpg"
        }
    };

    let data = JSON.parse(localStorage.getItem("selectedAppointment")) || [];
    console.log(data);
    

    if (!data) {
        alert("No appointment data found");
        return;
    }

    let doctor = doctors[data.doctorKey];

    document.getElementById("doctorName").innerText = doctor.name;
    document.getElementById("doctorDesig").innerText = doctor.desig;
    document.getElementById("doctorImg").src = doctor.img;
    document.getElementById("doctorDate").innerText = data.date;

    let form = document.getElementById("appointmentForm");

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        let fname = document.getElementById("fname").value.trim();
        let lname = document.getElementById("lname").value.trim();
        let mobile = document.getElementById("mobile").value.trim();
        let email = document.getElementById("email").value.trim();
        let age = document.getElementById("age").value.trim();
        let gender = document.getElementById("gender").value;
        let desc = document.getElementById("desc").value.trim();

// ella information nu fill pannatha ulla pogum
        if (!fname || !lname || !mobile || !email || !age || !gender || !desc) {
            alert("Please fill all fields");
            return;
        }

        let allAppointments = JSON.parse(localStorage.getItem("appointments")) || [];
// already book pannavaga panna mudiyathu
        let alreadyBooked = allAppointments.some(function (item) {
            return (
                item.patient.mobile === mobile &&
                item.date === data.date &&
                item.doctor.name === doctor.name
            );
        });

        if (alreadyBooked) {
            alert("This patient already booked appointment for this doctor on this date!");
            return;
        }

        let finalData = {
            ...data,
            doctor: doctor,
            patient: {
                name: fname + " " + lname,
                mobile,
                email,
                age,
                gender,
                problem: desc
            }
        };

        allAppointments.push(finalData);
        localStorage.setItem("appointments", JSON.stringify(allAppointments));

// form ltheriya kudathu patient oda details mattu theariyanu

        form.style.display = "none";
        document.getElementById("summary").style.display = "block";

        document.getElementById("sDoctor").innerText = doctor.name;
        document.getElementById("sDate").innerText = data.date;
        document.getElementById("sName").innerText = finalData.patient.name;
        document.getElementById("sMobile").innerText = mobile;
        document.getElementById("sEmail").innerText = email;
        document.getElementById("sAge").innerText = age;
        document.getElementById("sGender").innerText = gender;
        document.getElementById("sDesc").innerText = desc;

        alert("Appointment Confirmed");
    });

});

function BackToHome() {
    window.location.href = "./bookin.html";
}

function admin() {
    window.location.href = "./admin.html";
}

















