const seatRecords = [
    {
        regNo: "12604512",
        name: "Rohan Sharma",
        programme: "B.Tech CSE",
        school: "Computer Science",
        semester: "Semester 1",
        section: "K4P26NY",
        subject: "Engineering Mathematics (MTH174)",
        date: "25 Nov 2026",
        time: "09:00 AM",
        block: "Block 34",
        room: "34-302",
        seat: "B12"
    },
    {
        regNo: "12604518",
        name: "Ananya Verma",
        programme: "B.Tech CSE",
        school: "Computer Science",
        semester: "Semester 1",
        section: "K4P26NY",
        subject: "Programming in Python (CSE111)",
        date: "27 Nov 2026",
        time: "10:00 AM",
        block: "Block 12",
        room: "12-204",
        seat: "A07"
    },
    {
        regNo: "12604529",
        name: "Karthik Nair",
        programme: "B.Tech CSE",
        school: "Computer Science",
        semester: "Semester 1",
        section: "K4P26NY",
        subject: "Design Thinking (CSE335)",
        date: "29 Nov 2026",
        time: "02:00 PM",
        block: "Block 25",
        room: "25-108",
        seat: "C15"
    }
];

let selectedRecord = seatRecords[0];

const regInput = document.querySelector(".seat-search input");
const findBtn = document.querySelector(".seat-search button");
const seatBox = document.querySelector(".seat-section");
const navItems = document.querySelectorAll(".menu li");
const headerTitle = document.querySelector(".page-title h2");
const headerBreadcrumb = document.querySelector(".page-title p");
const guidelinesBtn = document.querySelector(".guideline-button");
const bellBtn = document.querySelector(".notification");

const outputCard = document.createElement("div");
outputCard.style.marginTop = "16px";
outputCard.style.padding = "16px";
outputCard.style.borderRadius = "8px";
outputCard.style.backgroundColor = "#FFFFFF";
outputCard.style.color = "#26364A";
if (seatBox) {
    seatBox.appendChild(outputCard);
}

function formatInput(text) {
    if (!text) {
        return "";
    }
    return String(text).trim().toUpperCase();
}

function searchStudentSeat(query) {
    const cleaned = formatInput(query);
    for (let i = 0; i < seatRecords.length; i++) {
        const entry = seatRecords[i];
        const sameReg = formatInput(entry.regNo) === cleaned;
        const sameName = formatInput(entry.name).includes(cleaned);
        if (sameReg || sameName) {
            return entry;
        }
    }
    return null;
}

function refreshProfileDetails(student) {
    const fields = document.querySelectorAll(".student-info .info-item h3");
    const sideName = document.querySelector(".profile h3");
    const sideAvatar = document.querySelector(".profile-pic");
    const topAvatar = document.querySelector(".small-avatar");
    const greeting = document.querySelector(".welcome h1");

    if (fields.length >= 6) {
        fields[0].textContent = student.name;
        fields[1].textContent = student.regNo;
        fields[2].textContent = student.programme;
        fields[3].textContent = student.school;
        fields[4].textContent = student.semester;
        fields[5].textContent = student.section;
    }

    const initial = student.name.charAt(0).toUpperCase();
    if (sideName) sideName.textContent = student.name;
    if (sideAvatar) sideAvatar.textContent = initial;
    if (topAvatar) topAvatar.textContent = initial;
    if (greeting) {
        const firstName = student.name.split(" ")[0];
        greeting.textContent = "Welcome back, " + firstName + "!";
    }
}

function createSeatRowList(student) {
    const seats = [];
    for (let num = 1; num <= 10; num++) {
        const code = "S" + num;
        if (code === formatInput(student.seat)) {
            seats.push("[" + code + " - Assigned]");
        } else {
            seats.push(code);
        }
    }
    return seats.join("  |  ");
}

const showAllocation = (student, rawInput) => {
    try {
        if (!student) {
            outputCard.style.borderLeft = "4px solid #E98268";
            outputCard.innerHTML =
                "<h3 style='margin-bottom:6px; color:#172B4D;'>Record Not Found</h3>" +
                "<p style='font-size:12px; color:#596779;'>No match for <strong>" +
                rawInput +
                "</strong>. Try <strong>12604512</strong>, <strong>12604518</strong>, or <strong>12604529</strong>.</p>";
            return;
        }

        selectedRecord = student;
        refreshProfileDetails(student);

        outputCard.style.borderLeft = "4px solid #168C83";
        outputCard.innerHTML =
            "<h3 style='margin-bottom:8px; color:#172B4D;'>" +
            student.name +
            " (" +
            student.regNo +
            ")</h3>" +
            "<p style='font-size:12px; margin-bottom:6px;'><strong>Course:</strong> " +
            student.subject +
            " | <strong>Schedule:</strong> " +
            student.date +
            " at " +
            student.time +
            "</p>" +
            "<p style='font-size:12px; margin-bottom:10px; color:#168C83;'><strong>Block:</strong> " +
            student.block +
            " &nbsp;•&nbsp; <strong>Room:</strong> " +
            student.room +
            " &nbsp;•&nbsp; <strong>Seat:</strong> " +
            student.seat +
            "</p>" +
            "<p style='font-size:11px; background:#F8F8F5; padding:10px; border-radius:6px;'><strong>Hall Seats:</strong> " +
            createSeatRowList(student) +
            "</p>";
    } catch (err) {
        outputCard.innerHTML = "<p style='color:#D66C50; font-size:12px;'>Error: " + err.message + "</p>";
    } finally {
        console.log("Lookup ran for:", rawInput);
    }
};

function runSearch() {
    const value = regInput ? regInput.value : "";
    if (formatInput(value) === "") {
        showAllocation(seatRecords[0], seatRecords[0].regNo);
        return;
    }
    const found = searchStudentSeat(value);
    showAllocation(found, value);
}

if (findBtn) {
    findBtn.addEventListener("click", runSearch);
}

if (regInput) {
    regInput.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
            runSearch();
        }
    });
}

navItems.forEach((item) => {
    item.addEventListener("click", function () {
        for (let i = 0; i < navItems.length; i++) {
            navItems[i].classList.remove("active");
        }
        item.classList.add("active");

        const label = item.textContent.trim();
        if (headerTitle) headerTitle.textContent = label;
        if (headerBreadcrumb) headerBreadcrumb.textContent = "Student Portal / " + label;

        if (label.includes("Find My Seat") && seatBox) {
            seatBox.scrollIntoView({ behavior: "smooth" });
        }
    });
});

const additionalGuidelines = [
    "Bring your printed admit card along with your student ID card.",
    "Keep mobile phones and smartwatches switched off inside bags."
];

let extraShown = false;

if (guidelinesBtn) {
    guidelinesBtn.addEventListener("click", function () {
        const list = document.querySelector(".guidelines-box ul");
        if (list && !extraShown) {
            additionalGuidelines.forEach((line) => {
                const li = document.createElement("li");
                li.textContent = line;
                list.appendChild(li);
            });
            extraShown = true;
            guidelinesBtn.textContent = "All Guidelines Shown";
        }
    });
}

if (bellBtn) {
    bellBtn.addEventListener("click", function () {
        alert("Reminder: Verify your room and seat number before entering the exam block.");
    });
}

showAllocation(selectedRecord, selectedRecord.regNo);