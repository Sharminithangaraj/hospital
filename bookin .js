document.addEventListener("DOMContentLoaded", function () {

    let nextBtn = document.getElementById("nextBtn");
    let speciality = document.getElementById("speciality");
    let doctor = document.getElementById("doctor");
    let dateInput = document.getElementById("appointment-date");

    
    let today = new Date().toISOString().split("T")[0];
    dateInput.min = today;

    nextBtn.addEventListener("click", function () {

        if (speciality.value === "") {
            alert("Select speciality");
            speciality.focus();
            return;
        }

        if (doctor.value === "") {
            alert("Select doctor");
            doctor.focus();
            return;
        }

        if (dateInput.value === "") {
            alert("Select date");
            dateInput.focus();
            return;
        }

        let appointmentData = {
            speciality: speciality.value,
            doctorKey: doctor.value,
            date: dateInput.value
        };

        localStorage.setItem(
            "selectedAppointment",
            JSON.stringify(appointmentData)
        );

        window.location.href = "next.html";
    });
});




