
// document.addEventListener("DOMContentLoaded", function () {

//     let data = JSON.parse(localStorage.getItem("appointments")) || [];

//     let rowsPerPage = 5;
//     let currentPage = 1;

//     let tableBody = document.querySelector("#appointmentTable tbody");
//     let pagination = document.getElementById("pagination");


//     function displayTable() {

//         tableBody.innerHTML = "";

//         if (data.length === 0) {
//             tableBody.innerHTML = `
//                 <tr>
//                     <td colspan="7">No Appointments Found</td>
//                 </tr>
//             `;
//             return;
//         }

//         let start = (currentPage - 1) * rowsPerPage;
//         let end = start + rowsPerPage;

//         let paginatedData = data.slice(start, end);

//         paginatedData.forEach(function (item, index) {

//             let row = `
//                 <tr>
//                     <td>${start + index + 1}</td>
//                     <td>${item.doctor.name}</td>
//                     <td>${item.speciality}</td>
//                     <td>${item.patient.name}</td>
//                     <td>${item.date}</td>
//                     <td>${item.patient.mobile}</td>
//                     <td>${item.patient.email}</td>
//                 </tr>
//             `;

//             tableBody.innerHTML += row;
//         });

//         setupPagination();
//     }


//     function setupPagination() {

//         pagination.innerHTML = "";

//         let pageCount = Math.ceil(data.length / rowsPerPage);

//         // Previous Button click panna munnadiku porathuku
//         let prevLi = document.createElement("li");
//         prevLi.className = "page-item";

//         let prevLink = document.createElement("a");
//         prevLink.className = "page-link";
//         prevLink.href = "#";
//         prevLink.textContent = "Previous";

//         if (currentPage === 1) {
//             prevLi.classList.add("disabled");
//         }

//         prevLink.addEventListener("click", function (e) {
//             e.preventDefault();
//             if (currentPage > 1) {
//                 currentPage--;
//                 displayTable();
//             }
//         });

//         prevLi.appendChild(prevLink);
//         pagination.appendChild(prevLi);


//         // Page Numbers ku
//         for (let i = 1; i <= pageCount; i++) {

//             let li = document.createElement("li");
//             li.className = "page-item";

//             let link = document.createElement("a");
//             link.className = "page-link";
//             link.href = "#";
//             link.textContent = i;

//             if (i === currentPage) {
//                 link.classList.add("active");
//             }

//             link.addEventListener("click", function (e) {
//                 e.preventDefault();
//                 currentPage = i;
//                 displayTable();
//             });

//             li.appendChild(link);
//             pagination.appendChild(li);
//         }


//         // Next Button ku
//         let nextLi = document.createElement("li");
//         nextLi.className = "page-item";

//         let nextLink = document.createElement("a");
//         nextLink.className = "page-link";
//         nextLink.href = "#";
//         nextLink.textContent = "Next";

//         if (currentPage === pageCount) {
//             nextLi.classList.add("disabled");
//         }

//         nextLink.addEventListener("click", function (e) {
//             e.preventDefault();
//             if (currentPage < pageCount) {
//                 currentPage++;
//                 displayTable();
//             }
//         });

//         nextLi.appendChild(nextLink);
//         pagination.appendChild(nextLi);
//     }


//     displayTable();

// });


// function goHome() {
//     window.location.href = "./admin.html";
// }
// // final




document.addEventListener("DOMContentLoaded", function () {

    let originalData = JSON.parse(localStorage.getItem("appointments")) || [];
    let filteredData = [...originalData];

    let rowsPerPage = 5;
    let currentPage = 1;

    let tableBody = document.querySelector("#appointmentTable tbody");
    let pagination = document.getElementById("pagination");

    let filterBtn = document.getElementById("filterBtn");
    let resetBtn = document.getElementById("resetBtn");
    let filterDateInput = document.getElementById("filterDate");


    function displayTable() {

        tableBody.innerHTML = "";

        if (filteredData.length === 0) {
            tableBody.innerHTML = `
                <tr>
                    <td colspan="7">No Appointments Found</td>
                </tr>
            `;
            pagination.innerHTML = "";
            return;
        }

        let start = (currentPage - 1) * rowsPerPage;
        let end = start + rowsPerPage;

        let paginatedData = filteredData.slice(start, end);

        paginatedData.forEach(function (item, index) {

            let row = `
                <tr>
                    <td>${start + index + 1}</td>
                    <td>${item.doctor.name}</td>
                    <td>${item.speciality}</td>
                    <td>${item.patient.name}</td>
                    <td>${item.date}</td>
                    <td>${item.patient.mobile}</td>
                    <td>${item.patient.email}</td>
                </tr>
            `;

            tableBody.innerHTML += row;
        });

        setupPagination();
    }


    function setupPagination() {

        pagination.innerHTML = "";

        let pageCount = Math.ceil(filteredData.length / rowsPerPage);

        // Previous
        let prevLi = document.createElement("li");
        prevLi.className = "page-item";

        let prevLink = document.createElement("a");
        prevLink.className = "page-link";
        prevLink.href = "#";
        prevLink.textContent = "Previous";

        if (currentPage === 1) {
            prevLi.classList.add("disabled");
        }

        prevLink.addEventListener("click", function (e) {
            e.preventDefault();
            if (currentPage > 1) {
                currentPage--;
                displayTable();
            }
        });

        prevLi.appendChild(prevLink);
        pagination.appendChild(prevLi);


        // Page Numbers
        for (let i = 1; i <= pageCount; i++) {

            let li = document.createElement("li");
            li.className = "page-item";

            let link = document.createElement("a");
            link.className = "page-link";
            link.href = "#";
            link.textContent = i;

            if (i === currentPage) {
                link.classList.add("active");
            }

            link.addEventListener("click", function (e) {
                e.preventDefault();
                currentPage = i;
                displayTable();
            });

            li.appendChild(link);
            pagination.appendChild(li);
        }


        // Next
        let nextLi = document.createElement("li");
        nextLi.className = "page-item";

        let nextLink = document.createElement("a");
        nextLink.className = "page-link";
        nextLink.href = "#";
        nextLink.textContent = "Next";

        if (currentPage === pageCount) {
            nextLi.classList.add("disabled");
        }

        nextLink.addEventListener("click", function (e) {
            e.preventDefault();
            if (currentPage < pageCount) {
                currentPage++;
                displayTable();
            }
        });

        nextLi.appendChild(nextLink);
        pagination.appendChild(nextLi);
    }


    //  FILTER FUNCTION
    filterBtn.addEventListener("click", function () {

        let selectedDate = filterDateInput.value;

        if (!selectedDate) {
            alert("Please select a date");
            return;
        }

        filteredData = originalData.filter(function (item) {
            return item.date === selectedDate;
        });

        currentPage = 1;
        displayTable();
    });


    //  RESET FUNCTION
    resetBtn.addEventListener("click", function () {

        filteredData = [...originalData];
        filterDateInput.value = "";
        currentPage = 1;
        displayTable();
    });


    displayTable();

});


function goHome() {
    window.location.href = "./admin.html";
}

