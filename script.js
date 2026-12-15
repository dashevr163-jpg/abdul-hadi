const initialStudents = [
  { name: "Emma Thompson", id: "STU-2025-020", grade: "Grade 5", enrolled: "Oct 10, 2025", status: "Active", color: "lilac", email: "emma.thompson@school.example", guardian: "Sarah Thompson", guardianPhone: "+1 202-555-0101", fee: 400, paid: true, attendance: "Present" },
  { name: "Lucas Martinez", id: "STU-2025-019", grade: "Grade 6", enrolled: "Oct 8, 2025", status: "Active", color: "blue", email: "lucas.martinez@school.example", guardian: "Elena Martinez", guardianPhone: "+1 202-555-0102", fee: 400, paid: false, attendance: "Present" },
  { name: "Sofia Kim", id: "STU-2025-018", grade: "Grade 7", enrolled: "Oct 6, 2025", status: "Active", color: "peach", email: "sofia.kim@school.example", guardian: "Daniel Kim", guardianPhone: "+1 202-555-0103", fee: 450, paid: true, attendance: "Present" },
  { name: "Mason Davis", id: "STU-2025-017", grade: "Grade 8", enrolled: "Oct 3, 2025", status: "Active", color: "mint", email: "mason.davis@school.example", guardian: "Rachel Davis", guardianPhone: "+1 202-555-0104", fee: 450, paid: false, attendance: "Absent" },
  { name: "Isabella Brown", id: "STU-2025-016", grade: "Grade 9", enrolled: "Oct 1, 2025", status: "Active", color: "pink", email: "isabella.brown@school.example", guardian: "Marcus Brown", guardianPhone: "+1 202-555-0105", fee: 500, paid: true, attendance: "Present" },
  { name: "Ethan Wilson", id: "STU-2025-015", grade: "Grade 10", enrolled: "Sep 29, 2025", status: "Active", color: "blue", email: "ethan.wilson@school.example", guardian: "Olivia Wilson", guardianPhone: "+1 202-555-0106", fee: 500, paid: false, attendance: "Present" },
  { name: "Amara Johnson", id: "STU-2025-014", grade: "Grade 11", enrolled: "Sep 26, 2025", status: "Active", color: "lilac", email: "amara.johnson@school.example", guardian: "Nia Johnson", guardianPhone: "+1 202-555-0107", fee: 500, paid: true, attendance: "Not marked" },
  { name: "Benjamin Lee", id: "STU-2025-013", grade: "Grade 12", enrolled: "Sep 24, 2025", status: "Active", color: "mint", email: "benjamin.lee@school.example", guardian: "Grace Lee", guardianPhone: "+1 202-555-0108", fee: 500, paid: true, attendance: "Present" },
  { name: "Chloe Anderson", id: "STU-2025-012", grade: "Grade 5", enrolled: "Sep 22, 2025", status: "Active", color: "peach", email: "chloe.anderson@school.example", guardian: "Peter Anderson", guardianPhone: "+1 202-555-0109", fee: 400, paid: false, attendance: "Present" },
  { name: "James Garcia", id: "STU-2025-011", grade: "Grade 6", enrolled: "Sep 19, 2025", status: "Active", color: "blue", email: "james.garcia@school.example", guardian: "Lucia Garcia", guardianPhone: "+1 202-555-0110", fee: 400, paid: true, attendance: "Absent" },
  { name: "Mia Robinson", id: "STU-2025-010", grade: "Grade 7", enrolled: "Sep 17, 2025", status: "Active", color: "pink", email: "mia.robinson@school.example", guardian: "Andre Robinson", guardianPhone: "+1 202-555-0111", fee: 450, paid: false, attendance: "Present" },
  { name: "Alexander Clark", id: "STU-2025-009", grade: "Grade 8", enrolled: "Sep 15, 2025", status: "Active", color: "lilac", email: "alexander.clark@school.example", guardian: "Hannah Clark", guardianPhone: "+1 202-555-0112", fee: 450, paid: true, attendance: "Present" },
  { name: "Layla Nguyen", id: "STU-2025-008", grade: "Grade 9", enrolled: "Sep 12, 2025", status: "Active", color: "mint", email: "layla.nguyen@school.example", guardian: "Minh Nguyen", guardianPhone: "+1 202-555-0113", fee: 500, paid: false, attendance: "Not marked" },
  { name: "Henry Scott", id: "STU-2025-007", grade: "Grade 10", enrolled: "Sep 10, 2025", status: "Active", color: "peach", email: "henry.scott@school.example", guardian: "Emily Scott", guardianPhone: "+1 202-555-0114", fee: 500, paid: true, attendance: "Present" },
  { name: "Zoe Patel", id: "STU-2025-006", grade: "Grade 11", enrolled: "Sep 8, 2025", status: "Active", color: "pink", email: "zoe.patel@school.example", guardian: "Rohan Patel", guardianPhone: "+1 202-555-0115", fee: 500, paid: false, attendance: "Present" },
  { name: "Samuel Wright", id: "STU-2025-005", grade: "Grade 12", enrolled: "Sep 5, 2025", status: "Active", color: "blue", email: "samuel.wright@school.example", guardian: "Claire Wright", guardianPhone: "+1 202-555-0116", fee: 500, paid: true, attendance: "Present" },
  { name: "Aria Lewis", id: "STU-2025-004", grade: "Grade 5", enrolled: "Sep 3, 2025", status: "Active", color: "lilac", email: "aria.lewis@school.example", guardian: "Jordan Lewis", guardianPhone: "+1 202-555-0117", fee: 400, paid: false, attendance: "Present" },
  { name: "David Hall", id: "STU-2025-003", grade: "Grade 6", enrolled: "Sep 1, 2025", status: "Active", color: "mint", email: "david.hall@school.example", guardian: "Monica Hall", guardianPhone: "+1 202-555-0118", fee: 400, paid: true, attendance: "Absent" },
  { name: "Nora Young", id: "STU-2025-002", grade: "Grade 7", enrolled: "Aug 29, 2025", status: "Active", color: "peach", email: "nora.young@school.example", guardian: "Caleb Young", guardianPhone: "+1 202-555-0119", fee: 450, paid: false, attendance: "Not marked" },
  { name: "Jack Turner", id: "STU-2025-001", grade: "Grade 8", enrolled: "Aug 27, 2025", status: "Active", color: "blue", email: "jack.turner@school.example", guardian: "Rebecca Turner", guardianPhone: "+1 202-555-0120", fee: 450, paid: true, attendance: "Present" },
  { name: "Olivia Chen", id: "STU-2024-084", grade: "Grade 8", enrolled: "Oct 18, 2024", status: "Active", color: "lilac", email: "olivia.chen@school.example", fee: 450, paid: true, attendance: "Present" },
  { name: "Noah Williams", id: "STU-2024-083", grade: "Grade 6", enrolled: "Oct 17, 2024", status: "Active", color: "blue", email: "noah.williams@school.example", fee: 450, paid: false, attendance: "Present" },
  { name: "Ava Patel", id: "STU-2024-082", grade: "Grade 9", enrolled: "Oct 16, 2024", status: "Active", color: "peach", email: "ava.patel@school.example", fee: 500, paid: true, attendance: "Absent" },
  { name: "Ethan Brooks", id: "STU-2024-081", grade: "Grade 7", enrolled: "Oct 15, 2024", status: "Active", color: "mint", email: "ethan.brooks@school.example", fee: 450, paid: false, attendance: "Present" },
  { name: "Mia Rodriguez", id: "STU-2024-080", grade: "Grade 5", enrolled: "Oct 14, 2024", status: "Active", color: "pink", email: "mia.rodriguez@school.example", fee: 400, paid: true, attendance: "Present" },
  { name: "Liam Johnson", id: "STU-2024-079", grade: "Grade 10", enrolled: "Oct 11, 2024", status: "Active", color: "blue", email: "liam.johnson@school.example", fee: 500, paid: false, attendance: "Present" }
];

const classSections = ["Section A", "Section B", "Section C"];

const initialEnquiries = [
  { id: "INQ-2026-003", studentName: "Aanya Rao", grade: "Grade 5", guardian: "Priya Rao", guardianPhone: "+91 90000 00001", guardianEmail: "priya.rao@example.com", enquiryDate: "Dec 1, 2026", status: "New" },
  { id: "INQ-2026-002", studentName: "Kabir Menon", grade: "Grade 6", guardian: "Anita Menon", guardianPhone: "+91 90000 00002", guardianEmail: "anita.menon@example.com", enquiryDate: "Nov 29, 2026", status: "Contacted" },
  { id: "INQ-2026-001", studentName: "Anaya Shah", grade: "Grade 8", guardian: "Rohan Shah", guardianPhone: "+91 90000 00003", guardianEmail: "rohan.shah@example.com", enquiryDate: "Nov 27, 2026", status: "Application received" }
];

let students = loadStudents();
let admissions = loadAdmissions();
let activePage = "dashboard";
let toastTimeout;
const staffProfiles = {
  principal: {
    name: "Alex Morgan",
    initials: "AM",
    workspaceIcon: "⌂",
    role: "Principal",
    pages: ["dashboard", "students", "admissions", "attendance", "fees", "timetable"],
    navigation: { students: "Students", admissions: "Admissions", attendance: "Attendance", fees: "Fees", timetable: "Timetable" },
    dashboardSubtitle: "A focused, school-wide snapshot of today.",
    greeting: "Good morning, Alex",
    eyebrow: "PRINCIPAL WORKSPACE",
    title: "School leadership",
    description: "Keep a school-wide view of student attendance, enrollment, and fee activity.",
    actions: [
      { icon: "✓", title: "Review attendance", detail: "Check today's roll", page: "attendance" },
      { icon: "₹", title: "Fee overview", detail: "See payments due", page: "fees" },
      { icon: "✉", title: "Admissions enquiries", detail: "Review prospective students", page: "admissions" },
      { icon: "♙", title: "Student directory", detail: "Browse enrollment", page: "students" }
    ]
  },
  teacher: {
    name: "Jamie Rivera",
    initials: "JR",
    workspaceIcon: "✎",
    role: "Teacher",
    pages: ["dashboard", "students", "attendance", "timetable"],
    navigation: { students: "My classes", attendance: "Class attendance", timetable: "Timetable" },
    dashboardSubtitle: "Your classes, student rosters, and teaching schedule.",
    greeting: "Good morning, Jamie",
    eyebrow: "TEACHER WORKSPACE",
    title: "Your teaching day",
    description: "Choose one of your three class sections to view its roster and attendance.",
    actions: [
      { icon: "✓", title: "Take attendance", detail: "Update today's roll", page: "attendance" },
      { icon: "▤", title: "View timetable", detail: "Check this week's plan", page: "timetable" },
      { icon: "♙", title: "View a class", detail: "Choose a class section", page: "students" }
    ]
  },
  office: {
    name: "Taylor Reed",
    initials: "TR",
    workspaceIcon: "▤",
    role: "Office staff",
    pages: ["dashboard", "students", "admissions", "fees"],
    navigation: { students: "Student records", admissions: "Admissions", fees: "Fees & payments" },
    dashboardSubtitle: "Quick access to registrations and fee follow-ups.",
    greeting: "Good morning, Taylor",
    eyebrow: "OFFICE WORKSPACE",
    title: "Front office",
    description: "Shortcuts for enquiries, student registrations, and fee payments.",
    actions: [
      { icon: "♙", title: "Student records", detail: "Find an enrolled student", page: "students" },
      { icon: "₹", title: "Record a payment", detail: "Update the fee register", page: "fees" },
      { icon: "✉", title: "Admissions enquiries", detail: "Follow up with families", page: "admissions" }
    ]
  }
};

function loadStaffRole() {
  try {
    const savedRole = localStorage.getItem("classroom-staff-role");
    return Object.prototype.hasOwnProperty.call(staffProfiles, savedRole) ? savedRole : "principal";
  } catch (error) {
    console.warn("Could not load the saved staff view.", error);
    return "principal";
  }
}

let activeStaffRole = loadStaffRole();

function loadTeacherSection() {
  try {
    const savedSection = localStorage.getItem("classroom-teacher-section");
    return classSections.includes(savedSection) ? savedSection : classSections[0];
  } catch (error) {
    console.warn("Could not load the saved teacher class.", error);
    return classSections[0];
  }
}

let activeTeacherSection = loadTeacherSection();

function saveTeacherSection(section) {
  try {
    localStorage.setItem("classroom-teacher-section", section);
  } catch (error) {
    console.warn("Could not save the selected teacher class.", error);
    showToast("Your selected class could not be saved in this browser.");
  }
}

function upgradeLegacyFee(fee) {
  const updatedFees = { 400: 40000, 450: 45000, 500: 50000 };
  return updatedFees[fee] || fee;
}

function getSectionCounts(studentList) {
  const counts = {};
  classSections.forEach((section) => { counts[section] = 0; });
  studentList.forEach((student) => {
    if (classSections.includes(student.section)) counts[student.section] += 1;
  });
  return counts;
}

function getLeastPopulatedSection(counts) {
  return classSections.reduce((least, section) => counts[section] < counts[least] ? section : least, classSections[0]);
}

function assignMissingSections(studentList) {
  const counts = getSectionCounts(studentList);
  let changed = false;
  const sectionedStudents = studentList.map((student) => {
    if (classSections.includes(student.section)) return student;
    const section = getLeastPopulatedSection(counts);
    counts[section] += 1;
    changed = true;
    return { ...student, section };
  });
  return { students: sectionedStudents, changed };
}

function loadStudents() {
  try {
    const saved = localStorage.getItem("classroom-students");
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) {
        const sampleIds = new Set(initialStudents.map((student) => student.id));
        const normalizedStudents = parsed.map((student) => {
          const fee = upgradeLegacyFee(student.fee);
          return fee === student.fee ? student : { ...student, fee };
        });
        const savedIds = new Set(normalizedStudents.map((student) => student.id));
        const newSamples = initialStudents
          .filter((student) => !savedIds.has(student.id))
          .map((student) => ({ ...student, fee: upgradeLegacyFee(student.fee) }));
        const feesWereUpgraded = normalizedStudents.some((student, index) => student !== parsed[index]);

        const savedCustomStudents = normalizedStudents.filter((student) => !sampleIds.has(student.id));
        const savedSamples = normalizedStudents.filter((student) => sampleIds.has(student.id));
        const mergedStudents = [...savedCustomStudents, ...newSamples, ...savedSamples];
        const sectioned = assignMissingSections(mergedStudents);
        if (!newSamples.length && !feesWereUpgraded && !sectioned.changed) return parsed;
        try {
          localStorage.setItem("classroom-students", JSON.stringify(sectioned.students));
        } catch (error) {
          console.warn("Could not save updated student records.", error);
        }
        return sectioned.students;
      }
    }
  } catch (error) {
    console.warn("Could not load saved student records.", error);
  }
  const normalizedSamples = initialStudents.map((student) => ({ ...student, fee: upgradeLegacyFee(student.fee) }));
  return assignMissingSections(normalizedSamples).students;
}

function loadAdmissions() {
  try {
    const saved = localStorage.getItem("classroom-admissions");
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (error) {
    console.warn("Could not load saved admission enquiries.", error);
  }
  return initialEnquiries.map((enquiry) => ({ ...enquiry }));
}

function saveStudents() {
  try {
    localStorage.setItem("classroom-students", JSON.stringify(students));
    return true;
  } catch (error) {
    showToast("Changes could not be saved in this browser.");
    console.error("Could not save student records.", error);
    return false;
  }
}

function saveAdmissions() {
  try {
    localStorage.setItem("classroom-admissions", JSON.stringify(admissions));
    return true;
  } catch (error) {
    showToast("Enquiry changes could not be saved in this browser.");
    console.error("Could not save admission enquiries.", error);
    return false;
  }
}

function createEnquiryId() {
  const year = new Date().getFullYear();
  const usedIds = new Set(admissions.map((enquiry) => enquiry.id));
  let number = 1;
  while (usedIds.has(`INQ-${year}-${String(number).padStart(3, "0")}`)) number += 1;
  return `INQ-${year}-${String(number).padStart(3, "0")}`;
}

function createStudentRecord({ name, grade, enrolled, guardian = "", guardianPhone = "", guardianEmail = "" }) {
  const idYear = new Date().getFullYear();
  const usedIds = new Set(students.map((student) => student.id));
  let idNumber = 1;
  while (usedIds.has(`STU-${idYear}-${String(idNumber).padStart(3, "0")}`)) idNumber += 1;
  return {
    name,
    id: `STU-${idYear}-${String(idNumber).padStart(3, "0")}`,
    grade,
    section: getLeastPopulatedSection(getSectionCounts(students)),
    enrolled,
    status: "Active",
    color: ["lilac", "blue", "peach", "mint", "pink"][students.length % 5],
    email: `${name.toLowerCase().replace(/[^a-z0-9]+/g, ".").replace(/^\.+|\.+$/g, "")}@school.example`,
    guardian,
    guardianPhone,
    guardianEmail,
    fee: grade === "Grade 5" || grade === "Grade 6" ? 40000 : grade === "Grade 7" || grade === "Grade 8" ? 45000 : 50000,
    paid: false,
    attendance: "Not marked"
  };
}

function initials(name) {
  return name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase();
}

function formatCurrency(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(amount);
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function studentRow(student) {
  return `<tr>
    <td><div class="student-cell"><span class="student-avatar avatar-${escapeHTML(student.color)}">${escapeHTML(initials(student.name))}</span><span>${escapeHTML(student.name)}${studentContactDetails(student)}</span></div></td>
    <td>${escapeHTML(student.id)}</td><td>${escapeHTML(student.grade)}<small class="student-section">${escapeHTML(student.section)}</small></td><td>${escapeHTML(student.enrolled)}</td>
    <td><span class="status-badge status-active">${escapeHTML(student.status)}</span></td>
  </tr>`;
}

function studentContactDetails(student) {
  const guardianDetails = student.guardian
    ? `<small>Guardian: ${escapeHTML(student.guardian)} · ${escapeHTML(student.guardianPhone)}${student.guardianEmail ? ` · ${escapeHTML(student.guardianEmail)}` : ""}</small>`
    : "";
  return `<small>${escapeHTML(student.email)}</small>${guardianDetails}`;
}

function getRoleStudents() {
  return activeStaffRole === "teacher"
    ? students.filter((student) => student.section === activeTeacherSection)
    : students;
}

function renderStudents(query = "") {
  const search = query.trim().toLowerCase();
  const roleStudents = getRoleStudents();
  const filtered = roleStudents.filter((student) =>
    [student.name, student.id, student.grade, student.section, student.email, student.guardian || "", student.guardianPhone || "", student.guardianEmail || ""]
      .some((value) => value.toLowerCase().includes(search))
  );
  const rows = filtered.length ? filtered.map(studentRow).join("") :
    '<tr><td class="empty-state" colspan="5">No students found. Try another search.</td></tr>';
  document.getElementById("students-table-body").innerHTML = rows;
  document.getElementById("directory-count").textContent = String(filtered.length);
  document.getElementById("student-nav-count").textContent = String(roleStudents.length);
  document.getElementById("recent-students-body").innerHTML = students.slice(0, 4).map(studentRow).join("");
  renderDashboardStats();
}

function renderDashboardStats() {
  const roleStudents = getRoleStudents();
  const present = roleStudents.filter((student) => student.attendance === "Present").length;
  const absent = roleStudents.filter((student) => student.attendance === "Absent").length;
  const unmarked = roleStudents.filter((student) => student.attendance === "Not marked").length;
  const collected = roleStudents.filter((student) => student.paid).reduce((sum, student) => sum + student.fee, 0);
  const outstanding = roleStudents.filter((student) => !student.paid).reduce((sum, student) => sum + student.fee, 0);
  const attendanceRate = roleStudents.length ? Math.round((present / roleStudents.length) * 100) : 0;
  let metrics;

  if (activeStaffRole === "teacher") {
    metrics = [
      { icon: "♙", color: "icon-lilac", label: activeTeacherSection, value: roleStudents.length, foot: "Students in this section" },
      { icon: "✓", color: "icon-mint", label: "Present today", value: `${present} / ${roleStudents.length}`, foot: `${attendanceRate}% of your class` },
      { icon: "◷", color: "icon-peach", label: "Needs follow-up", value: absent + unmarked, foot: `${absent} absent · ${unmarked} not marked` },
      { icon: "▤", color: "icon-blue", label: "Next lesson", value: "Math", foot: "10:15 AM" }
    ];
  } else if (activeStaffRole === "office") {
    const unpaidCount = roleStudents.filter((student) => !student.paid).length;
    const newEnquiryCount = admissions.filter((enquiry) => enquiry.status === "New").length;
    metrics = [
      { icon: "♙", color: "icon-lilac", label: "Student records", value: roleStudents.length, foot: "In the school directory" },
      { icon: "₹", color: "icon-mint", label: "Fees collected", value: formatCurrency(collected), foot: "Recorded payments" },
      { icon: "◷", color: "icon-peach", label: "Outstanding fees", value: formatCurrency(outstanding), foot: `${unpaidCount} accounts need follow-up` },
      { icon: "✉", color: "icon-blue", label: "New enquiries", value: newEnquiryCount, foot: "Waiting for follow-up" }
    ];
  } else {
    metrics = [
      { icon: "♙", color: "icon-lilac", label: "Total students", value: roleStudents.length, foot: "Across all grade levels" },
      { icon: "✓", color: "icon-mint", label: "Present today", value: `${present} / ${roleStudents.length}`, foot: `${attendanceRate}% school attendance` },
      { icon: "₹", color: "icon-peach", label: "Fees collected", value: formatCurrency(collected), foot: `${formatCurrency(outstanding)} outstanding` },
      { icon: "▤", color: "icon-blue", label: "Upcoming events", value: "03", foot: "Next: Science fair · " + document.getElementById("next-event-date").textContent }
    ];
  }

  document.getElementById("dashboard-stats").innerHTML = metrics.map((metric) => `
    <article class="stat-card">
      <div class="stat-top"><span class="stat-icon ${metric.color}">${metric.icon}</span></div>
      <p class="stat-label">${metric.label}</p><div class="stat-value">${metric.value}</div><p class="stat-foot">${metric.foot}</p>
    </article>`).join("");
}

function renderStaffWorkspace() {
  const profile = staffProfiles[activeStaffRole];
  document.getElementById("staff-role").value = activeStaffRole;
  document.getElementById("profile-avatar").textContent = profile.initials;
  document.getElementById("profile-display-name").textContent = profile.name;
  document.getElementById("profile-role").textContent = profile.role;
  document.getElementById("dashboard-greeting").textContent = profile.greeting;
  document.getElementById("dashboard-subtitle").textContent = profile.dashboardSubtitle;
  document.getElementById("workspace-icon").textContent = profile.workspaceIcon;
  document.getElementById("workspace-eyebrow").textContent = profile.eyebrow;
  document.getElementById("workspace-title").textContent = profile.title;
  document.getElementById("workspace-description").textContent = profile.description;
  document.getElementById("breadcrumb-current").textContent =
    profile.navigation[activePage] || activePage.charAt(0).toUpperCase() + activePage.slice(1);
  document.getElementById("dashboard-overview-grid").hidden = activeStaffRole !== "principal";
  document.getElementById("dashboard-recent").hidden = activeStaffRole !== "principal";
  document.getElementById("dashboard-role-panel").hidden = activeStaffRole === "principal";
  document.querySelectorAll(".nav-item").forEach((button) => {
    const page = button.dataset.page;
    button.hidden = !profile.pages.includes(page);
    const label = button.querySelector(".nav-text");
    if (profile.navigation[page]) label.textContent = profile.navigation[page];
  });
  const isTeacher = activeStaffRole === "teacher";
  document.getElementById("students-title").textContent = isTeacher ? `${activeTeacherSection} roster` : "Students";
  document.getElementById("students-subtitle").textContent = isTeacher
    ? "Your class roster and student contact details."
    : activeStaffRole === "office" ? "Manage student records and new registrations." : "Manage your student community in one place.";
  document.getElementById("student-directory-title").textContent = isTeacher ? `${activeTeacherSection} students` : "All students";
  document.getElementById("student-directory-description").textContent = isTeacher
    ? `Showing students assigned to ${activeTeacherSection}.`
    : activeStaffRole === "office" ? "Search student records and review registrations." : "Search and manage student records";
  document.getElementById("attendance-title").textContent = isTeacher ? "Class attendance" : "Attendance";
  document.getElementById("attendance-subtitle").textContent = isTeacher
    ? `Take attendance for ${activeTeacherSection}.`
    : "Keep track of who’s here today.";
  document.getElementById("teacher-students-section-control").hidden = !isTeacher;
  document.getElementById("teacher-attendance-section-control").hidden = !isTeacher;
  document.querySelectorAll(".teacher-section-filter select").forEach((select) => {
    select.innerHTML = classSections.map((section) =>
      `<option value="${section}"${section === activeTeacherSection ? " selected" : ""}>${section}</option>`
    ).join("");
  });
  document.getElementById("role-actions").innerHTML = profile.actions.map((action) => `
    <button class="role-action" type="button" data-page-link="${action.page}" aria-label="${action.title}: ${action.detail}">
      <span class="role-action-icon">${action.icon}</span>
      <span class="role-action-copy"><strong>${action.title}</strong><small>${action.detail}</small></span>
      <span class="role-action-arrow" aria-hidden="true">→</span>
    </button>`).join("");
}

function renderRoleDashboard() {
  const roleStudents = getRoleStudents();
  const present = roleStudents.filter((student) => student.attendance === "Present").length;
  const absent = roleStudents.filter((student) => student.attendance === "Absent").length;
  const unmarked = roleStudents.filter((student) => student.attendance === "Not marked").length;
  const outstandingCount = students.filter((student) => !student.paid).length;
  const outstanding = students.filter((student) => !student.paid).reduce((sum, student) => sum + student.fee, 0);
  const newEnquiryCount = admissions.filter((enquiry) => enquiry.status === "New").length;
  let focusItems = [];

  if (activeStaffRole === "teacher") {
    focusItems = [
      { icon: "♙", color: "icon-lilac", title: `${activeTeacherSection} roster`, detail: `${roleStudents.length} students assigned to this section`, action: "students", label: "Open roster" },
      { icon: "✓", color: "icon-mint", title: "Attendance today", detail: `${present} present · ${absent} absent · ${unmarked} not marked`, action: "attendance", label: "Take attendance" },
      { icon: "▤", color: "icon-blue", title: "Next lesson", detail: "Mathematics · 10:15 AM", action: "timetable", label: "View timetable" }
    ];
  } else if (activeStaffRole === "office") {
    focusItems = [
      { icon: "₹", color: "icon-peach", title: "Fee follow-up", detail: `${outstandingCount} accounts · ${formatCurrency(outstanding)} outstanding`, action: "fees", label: "Open fee register" },
      { icon: "✉", color: "icon-lilac", title: "New enquiries", detail: `${newEnquiryCount} ${newEnquiryCount === 1 ? "prospective family is" : "prospective families are"} waiting for follow-up`, action: "admissions", label: "Review enquiries" },
      { icon: "♙", color: "icon-blue", title: "Student records", detail: `${students.length} current students in the school register.`, action: "students", label: "View records" }
    ];
  }
  const profile = staffProfiles[activeStaffRole];
  const sectionGrid = document.getElementById("teacher-section-grid");
  sectionGrid.hidden = activeStaffRole !== "teacher";
  sectionGrid.innerHTML = activeStaffRole === "teacher" ? classSections.map((section) => {
    const count = students.filter((student) => student.section === section).length;
    const selected = section === activeTeacherSection;
    return `<button class="teacher-section-card${selected ? " selected" : ""}" type="button" data-teacher-section="${section}" aria-pressed="${selected}">
      <span class="section-card-mark">${section.slice(-1)}</span>
      <span class="section-card-copy"><strong>${section}</strong><small>${count} ${count === 1 ? "student" : "students"}</small></span>
      ${selected ? '<span class="section-card-current">Selected</span>' : ""}
    </button>`;
  }).join("") : "";
  document.getElementById("dashboard-role-panel-title").textContent = activeStaffRole === "teacher" ? "Your class today" : "Office priorities";
  document.getElementById("dashboard-role-panel-description").textContent = activeStaffRole === "teacher"
    ? "Choose a section to see its students and attendance."
    : "Prospective student follow-up and fee payments that need attention.";
  document.getElementById("dashboard-role-content").innerHTML = focusItems.map((item) => `
    <article class="role-focus-card">
      <span class="stat-icon ${item.color}">${item.icon}</span>
      <div class="role-focus-copy"><strong>${item.title}</strong><p>${item.detail}</p></div>
      <button class="text-button" type="button" data-page-link="${item.action}">${item.label} <span>→</span></button>
    </article>`).join("");
  document.getElementById("dashboard-role-panel").hidden = activeStaffRole === "principal";
  document.getElementById("student-nav-count").textContent = String(roleStudents.length);
  if (!profile.pages.includes(activePage)) navigateTo("dashboard");
}

function renderAttendance() {
  const roleStudents = getRoleStudents();
  const counts = { Present: 0, Absent: 0, "Not marked": 0 };
  roleStudents.forEach((student) => { counts[student.attendance] = (counts[student.attendance] || 0) + 1; });
  document.getElementById("present-count").textContent = counts.Present;
  document.getElementById("absent-count").textContent = counts.Absent;
  document.getElementById("unmarked-count").textContent = counts["Not marked"];
  document.getElementById("attendance-table-body").innerHTML = roleStudents.length ? roleStudents.map((student) => {
    const index = students.indexOf(student);
    return `
    <tr><td><div class="student-cell"><span class="student-avatar avatar-${escapeHTML(student.color)}">${escapeHTML(initials(student.name))}</span><span>${escapeHTML(student.name)}${studentContactDetails(student)}</span></div></td>
    <td>${escapeHTML(student.id)}</td><td>${escapeHTML(student.grade)}<small class="student-section">${escapeHTML(student.section)}</small></td><td>
      <select class="select-control status-select" data-attendance-index="${index}" aria-label="Attendance for ${escapeHTML(student.name)}">
        ${["Present", "Absent", "Not marked"].map((status) => `<option${student.attendance === status ? " selected" : ""}>${status}</option>`).join("")}
      </select>
    </td></tr>`;
  }).join("") : '<tr><td class="empty-state" colspan="4">No student records are available for attendance.</td></tr>';
}

function renderFees() {
  const paid = students.filter((student) => student.paid).reduce((sum, student) => sum + student.fee, 0);
  const due = students.filter((student) => !student.paid).reduce((sum, student) => sum + student.fee, 0);
  document.getElementById("fee-collected").textContent = formatCurrency(paid);
  document.getElementById("fee-outstanding").textContent = formatCurrency(due);
  document.getElementById("fee-student-count").textContent = students.length.toLocaleString();
  document.getElementById("fees-table-body").innerHTML = students.length ? students.map((student, index) => `
    <tr><td><div class="student-cell"><span class="student-avatar avatar-${escapeHTML(student.color)}">${escapeHTML(initials(student.name))}</span><span>${escapeHTML(student.name)}${studentContactDetails(student)}</span></div></td>
    <td>${escapeHTML(student.id)}</td><td>${escapeHTML(student.grade)}<small class="student-section">${escapeHTML(student.section)}</small></td><td>${formatCurrency(student.fee)}</td>
    <td>${student.paid ? '<span class="status-badge status-paid">Paid</span>' : `<button class="fee-action" data-pay-index="${index}">Mark paid</button>`}</td></tr>`).join("") : '<tr><td class="empty-state" colspan="5">No student fees to show yet.</td></tr>';
}

function renderAdmissions(query = "") {
  const search = query.trim().toLowerCase();
  const filtered = admissions.filter((enquiry) =>
    [enquiry.studentName, enquiry.grade, enquiry.guardian, enquiry.guardianPhone, enquiry.guardianEmail]
      .some((value) => String(value || "").toLowerCase().includes(search))
  );
  const statusClasses = {
    New: "status-pending",
    Contacted: "status-active",
    "Visit scheduled": "status-unmarked",
    "Application received": "status-present",
    Enrolled: "status-paid",
    Closed: "status-overdue"
  };
  const statusOptions = ["New", "Contacted", "Visit scheduled", "Application received", "Closed"];
  const rows = filtered.length ? filtered.map((enquiry) => {
    const status = escapeHTML(enquiry.status);
    const statusClass = statusClasses[enquiry.status] || "status-pending";
    const statusControl = enquiry.status === "Enrolled"
      ? `<span class="status-badge ${statusClass}">Enrolled</span>`
      : `<select class="select-control status-select admission-status" data-admission-id="${escapeHTML(enquiry.id)}" aria-label="Admission stage for ${escapeHTML(enquiry.studentName)}">
          ${statusOptions.map((option) => `<option${enquiry.status === option ? " selected" : ""}>${option}</option>`).join("")}
        </select>`;
    const action = enquiry.status === "Enrolled"
      ? `<span class="admission-action-note">${escapeHTML(enquiry.studentId || "Added")}</span>`
      : enquiry.status === "Closed"
        ? '<span class="admission-action-note">Closed</span>'
        : `<button class="admission-enroll" type="button" data-enroll-id="${escapeHTML(enquiry.id)}">Enroll student</button>`;
    return `<tr>
      <td><div class="student-cell"><span class="student-avatar avatar-lilac">${escapeHTML(initials(enquiry.studentName))}</span><span>${escapeHTML(enquiry.studentName)}<small>${escapeHTML(enquiry.id)}</small></span></div></td>
      <td>${escapeHTML(enquiry.grade)}</td>
      <td>${escapeHTML(enquiry.guardian)}</td>
      <td><span class="admission-contact">${escapeHTML(enquiry.guardianPhone)}${enquiry.guardianEmail ? `<small>${escapeHTML(enquiry.guardianEmail)}</small>` : ""}</span></td>
      <td>${escapeHTML(enquiry.enquiryDate)}</td>
      <td>${statusControl}</td>
      <td>${action}</td>
    </tr>`;
  }).join("") : '<tr><td class="empty-state" colspan="7">No enquiries found. Add an enquiry to start your admissions list.</td></tr>';

  document.getElementById("admissions-total-count").textContent = String(admissions.length);
  document.getElementById("admissions-new-count").textContent = String(admissions.filter((enquiry) => enquiry.status === "New").length);
  document.getElementById("admissions-application-count").textContent = String(admissions.filter((enquiry) => enquiry.status === "Application received").length);
  document.getElementById("admissions-enrolled-count").textContent = String(admissions.filter((enquiry) => enquiry.status === "Enrolled").length);
  document.getElementById("admissions-list-count").textContent = String(filtered.length);
  document.getElementById("admissions-nav-count").textContent = String(admissions.filter((enquiry) => enquiry.status === "New").length);
  document.getElementById("admissions-table-body").innerHTML = rows;
}

function todayInputDate() {
  const date = new Date();
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function enrollAdmission(enquiryId) {
  const enquiry = admissions.find((item) => item.id === enquiryId);
  if (!enquiry || enquiry.status === "Closed" || enquiry.status === "Enrolled") return;
  const previousStatus = enquiry.status;
  const student = createStudentRecord({
    name: enquiry.studentName,
    grade: enquiry.grade,
    enrolled: formatEnrollmentDate(todayInputDate()),
    guardian: enquiry.guardian,
    guardianPhone: enquiry.guardianPhone,
    guardianEmail: enquiry.guardianEmail || ""
  });
  students.unshift(student);
  if (!saveStudents()) {
    students.shift();
    return;
  }
  enquiry.status = "Enrolled";
  enquiry.studentId = student.id;
  if (!saveAdmissions()) {
    enquiry.status = previousStatus;
    delete enquiry.studentId;
    students.shift();
    saveStudents();
    renderStudents(document.getElementById("student-search").value);
    return;
  }
  renderStudents(document.getElementById("student-search").value);
  renderAttendance();
  renderFees();
  renderAdmissions(document.getElementById("admissions-search").value);
  renderDashboardStats();
  renderRoleDashboard();
  showToast(`${enquiry.studentName} was added to the student register.`);
}

function updateDate() {
  const now = new Date();
  const formatted = new Intl.DateTimeFormat("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric" }).format(now);
  document.getElementById("today-date").textContent = formatted;
  document.getElementById("attendance-date").textContent = new Intl.DateTimeFormat("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" }).format(now);
  document.getElementById("dashboard-date").textContent = new Intl.DateTimeFormat("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" }).format(now).toUpperCase();

  const monday = new Date(now);
  monday.setDate(now.getDate() - ((now.getDay() + 6) % 7));
  document.getElementById("week-title").textContent = `Week of ${new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric" }).format(monday)}`;
  document.querySelectorAll("[data-weekday]").forEach((label, index) => {
    const date = new Date(monday);
    date.setDate(monday.getDate() + index);
    label.textContent = new Intl.DateTimeFormat("en-US", { weekday: "short" }).format(date).toUpperCase();
    document.querySelector(`[data-week-date="${index}"]`).textContent = String(date.getDate());
  });
  document.querySelectorAll("[data-event-offset]").forEach((day) => {
    const date = new Date(now);
    date.setDate(now.getDate() + Number(day.dataset.eventOffset));
    day.textContent = String(date.getDate()).padStart(2, "0");
    document.querySelector(`[data-event-month="${day.dataset.eventOffset}"]`).textContent =
      new Intl.DateTimeFormat("en-US", { month: "short" }).format(date).toUpperCase();
  });
  const nextEventDate = new Date(now);
  nextEventDate.setDate(now.getDate() + 4);
  document.getElementById("next-event-date").textContent =
    new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" }).format(nextEventDate);
}

function navigateTo(page) {
  if (!document.getElementById(`page-${page}`)) return;
  if (!staffProfiles[activeStaffRole].pages.includes(page)) return;
  activePage = page;
  document.querySelectorAll(".page-view").forEach((view) => view.classList.toggle("active", view.id === `page-${page}`));
  document.querySelectorAll(".nav-item").forEach((button) => button.classList.toggle("active", button.dataset.page === page));
  document.getElementById("breadcrumb-current").textContent =
    staffProfiles[activeStaffRole].navigation[page] || page.charAt(0).toUpperCase() + page.slice(1);
  document.getElementById("sidebar").classList.remove("open");
  document.getElementById("mobile-menu").setAttribute("aria-expanded", "false");
  if (page === "attendance") renderAttendance();
  if (page === "fees") renderFees();
  if (page === "students") renderStudents(document.getElementById("student-search").value);
  if (page === "admissions") renderAdmissions(document.getElementById("admissions-search").value);
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove("show"), 2800);
}

function openEnquiryModal() {
  if (!staffProfiles[activeStaffRole].pages.includes("admissions")) return;
  document.getElementById("enquiry-modal").hidden = false;
  document.getElementById("enquiry-form-error").textContent = "";
  document.getElementById("enquiry-form").reset();
  document.querySelector('[name="studentName"]').focus();
}

function closeEnquiryModal() {
  document.getElementById("enquiry-modal").hidden = true;
  document.getElementById("enquiry-form").reset();
}

function formatEnrollmentDate(value) {
  const date = new Date(`${value}T12:00:00`);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" }).format(date);
}

document.querySelectorAll(".nav-item").forEach((button) => button.addEventListener("click", () => navigateTo(button.dataset.page)));
document.querySelectorAll("[data-page-link]").forEach((button) => button.addEventListener("click", () => navigateTo(button.dataset.pageLink)));
document.getElementById("role-actions").addEventListener("click", (event) => {
  const action = event.target.closest("[data-page-link]");
  if (action) navigateTo(action.dataset.pageLink);
});
document.getElementById("dashboard-role-content").addEventListener("click", (event) => {
  const action = event.target.closest("[data-page-link]");
  if (action) navigateTo(action.dataset.pageLink);
});
document.getElementById("staff-role").addEventListener("change", (event) => {
  if (!Object.prototype.hasOwnProperty.call(staffProfiles, event.target.value)) return;
  activeStaffRole = event.target.value;
  renderStaffWorkspace();
  renderStudents(document.getElementById("student-search").value);
  renderAttendance();
  renderAdmissions(document.getElementById("admissions-search").value);
  renderDashboardStats();
  renderRoleDashboard();
  if (staffProfiles[activeStaffRole].pages.includes("fees")) renderFees();
  try {
    localStorage.setItem("classroom-staff-role", activeStaffRole);
  } catch (error) {
    console.warn("Could not save the selected staff view.", error);
  }
});
function selectTeacherSection(section) {
  if (!classSections.includes(section) || section === activeTeacherSection) return;
  activeTeacherSection = section;
  saveTeacherSection(section);
  renderStaffWorkspace();
  renderStudents(document.getElementById("student-search").value);
  renderAttendance();
  renderRoleDashboard();
}
document.querySelectorAll(".teacher-section-filter select").forEach((select) => {
  select.addEventListener("change", (event) => selectTeacherSection(event.target.value));
});
document.getElementById("teacher-section-grid").addEventListener("click", (event) => {
  const sectionButton = event.target.closest("[data-teacher-section]");
  if (sectionButton) selectTeacherSection(sectionButton.dataset.teacherSection);
});
document.getElementById("student-search").addEventListener("input", (event) => renderStudents(event.target.value));
document.getElementById("add-enquiry-button").addEventListener("click", openEnquiryModal);
document.getElementById("admissions-search").addEventListener("input", (event) => renderAdmissions(event.target.value));
document.getElementById("close-enquiry-modal").addEventListener("click", closeEnquiryModal);
document.getElementById("cancel-enquiry-modal").addEventListener("click", closeEnquiryModal);
document.getElementById("enquiry-modal").addEventListener("click", (event) => {
  if (event.target === event.currentTarget) closeEnquiryModal();
});
document.getElementById("global-search").addEventListener("input", (event) => {
  if (event.target.value.trim()) {
    navigateTo("students");
    document.getElementById("student-search").value = event.target.value;
    renderStudents(event.target.value);
  }
});
document.getElementById("mobile-menu").addEventListener("click", (event) => {
  const sidebar = document.getElementById("sidebar");
  const open = sidebar.classList.toggle("open");
  event.currentTarget.setAttribute("aria-expanded", String(open));
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !document.getElementById("enquiry-modal").hidden) closeEnquiryModal();
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    document.getElementById("global-search").focus();
  }
});

document.getElementById("enquiry-form").addEventListener("submit", (event) => {
  event.preventDefault();
  if (!staffProfiles[activeStaffRole].pages.includes("admissions")) return;
  const form = event.currentTarget;
  const studentName = form.elements.studentName.value.trim();
  const grade = form.elements.grade.value;
  const guardian = form.elements.guardian.value.trim();
  const guardianPhone = form.elements.guardianPhone.value.trim();
  const guardianEmail = form.elements.guardianEmail.value.trim();
  if (!studentName || !grade || !guardian || !guardianPhone) {
    document.getElementById("enquiry-form-error").textContent = "Please fill in the student, grade, guardian, and phone fields.";
    return;
  }
  const enquiry = {
    id: createEnquiryId(),
    studentName,
    grade,
    guardian,
    guardianPhone,
    guardianEmail,
    enquiryDate: formatEnrollmentDate(todayInputDate()),
    status: "New"
  };
  admissions.unshift(enquiry);
  if (!saveAdmissions()) {
    admissions.shift();
    return;
  }
  renderAdmissions(document.getElementById("admissions-search").value);
  renderDashboardStats();
  renderRoleDashboard();
  closeEnquiryModal();
  showToast(`${studentName}'s enquiry was added.`);
});

document.getElementById("admissions-table-body").addEventListener("change", (event) => {
  const select = event.target.closest("[data-admission-id]");
  if (!select) return;
  const enquiry = admissions.find((item) => item.id === select.dataset.admissionId);
  if (!enquiry || enquiry.status === "Enrolled") return;
  const previousStatus = enquiry.status;
  enquiry.status = select.value;
  if (!saveAdmissions()) enquiry.status = previousStatus;
  renderAdmissions(document.getElementById("admissions-search").value);
  renderDashboardStats();
  renderRoleDashboard();
});

document.getElementById("admissions-table-body").addEventListener("click", (event) => {
  const button = event.target.closest("[data-enroll-id]");
  if (button) enrollAdmission(button.dataset.enrollId);
});

document.getElementById("attendance-table-body").addEventListener("change", (event) => {
  const index = Number(event.target.dataset.attendanceIndex);
  if (!Number.isInteger(index) || !students[index]) return;
  students[index].attendance = event.target.value;
  saveStudents();
  renderAttendance();
  renderDashboardStats();
  renderRoleDashboard();
});

document.getElementById("fees-table-body").addEventListener("click", (event) => {
  const index = Number(event.target.dataset.payIndex);
  if (!Number.isInteger(index) || !students[index]) return;
  students[index].paid = true;
  saveStudents();
  renderFees();
  renderDashboardStats();
  renderRoleDashboard();
  showToast(`Payment marked as received for ${students[index].name}.`);
});

document.querySelector(".top-search").addEventListener("click", () => {
  if (window.matchMedia("(max-width: 620px)").matches) {
    navigateTo("students");
    document.getElementById("global-search").focus();
  }
});

updateDate();
renderStaffWorkspace();
renderStudents();
renderAttendance();
renderFees();
renderAdmissions();
renderRoleDashboard();
