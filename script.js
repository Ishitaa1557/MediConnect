
// PATIENT PROFILE FUNCTIONALITY

const profileForm = document.getElementById("profileForm");

if (profileForm) {

    const fields = [
        "fullName",
        "email",
        "phone",
        "dob",
        "gender",
        "city",
        "address"
    ];

    // Load previously saved information
    const savedProfile = JSON.parse(
        localStorage.getItem("mediConnectProfile") || "{}"
    );

    fields.forEach(function(field) {

        const input = document.getElementById(field);

        if (savedProfile[field] !== undefined) {
            input.value = savedProfile[field];
        }

    });

    // Update profile heading
    function updateName() {

        const name = document.getElementById("fullName").value;

        document.getElementById("displayName").textContent =
            name || "Demo Patient";
    }

    updateName();

    // Save profile information
    profileForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const profileData = {};

        fields.forEach(function(field) {

            profileData[field] =
                document.getElementById(field).value;

        });

        localStorage.setItem(
            "mediConnectProfile",
            JSON.stringify(profileData)
        );

        updateName();

        document.getElementById("saveMessage").textContent =
            "Profile updated successfully!";

    });

    // Update displayed name while typing
    document.getElementById("fullName").addEventListener(
        "input",
        updateName
    );

}

// =====================================
// MEDICAL RECORDS FUNCTIONALITY
// =====================================

if (document.getElementById("recordsForm")) {

    const recordsForm = document.getElementById("recordsForm");

    const recordsList = document.getElementById("recordsList");

    const searchRecords = document.getElementById("searchRecords");

    const recordCount = document.getElementById("recordCount");

    let medicalRecords = JSON.parse(
        localStorage.getItem("mediConnectRecords") || "[]"
    );


    // Save records to browser storage
    function saveRecords() {

        localStorage.setItem(
            "mediConnectRecords",
            JSON.stringify(medicalRecords)
        );

    }


    // Display medical records
    function displayRecords(records) {

        recordsList.replaceChildren();

        recordCount.textContent =
            records.length + (records.length === 1
                ? " record found"
                : " records found");


        if (records.length === 0) {

            const emptyMessage = document.createElement("p");

            emptyMessage.className = "empty-records";

            emptyMessage.textContent =
                medicalRecords.length === 0
                    ? "No records added yet."
                    : "No matching records found.";

            recordsList.appendChild(emptyMessage);

            return;
        }


        records.forEach(function(record) {

            const entry = document.createElement("div");

            entry.className = "record-entry";


            const icon = document.createElement("div");

            icon.className = "record-entry-icon";

            icon.textContent = "📄";


            const content = document.createElement("div");

            content.className = "record-entry-content";


            const title = document.createElement("h3");

            title.textContent = record.title;


            const date = document.createElement("p");

            date.textContent =
                "Date: " +
                new Date(record.date + "T00:00:00")
                    .toLocaleDateString("en-IN");


            const description = document.createElement("p");

            description.textContent = record.description;


            const category = document.createElement("span");

            category.className = "record-category";

            category.textContent = record.category;


            content.append(
                title,
                date,
                description,
                category
            );


            const deleteButton = document.createElement("button");

            deleteButton.className = "delete-record-button";

            deleteButton.type = "button";

            deleteButton.textContent = "Delete";

            deleteButton.dataset.id = record.id;


            entry.append(
                icon,
                content,
                deleteButton
            );

            recordsList.appendChild(entry);

        });

    }


    // Add a new medical record
    recordsForm.addEventListener("submit", function(event) {

        event.preventDefault();


        const newRecord = {

            id: Date.now().toString(),

            title: document.getElementById("recordTitle").value.trim(),

            category: document.getElementById("recordCategory").value,

            date: document.getElementById("recordDate").value,

            description: document
                .getElementById("recordDescription")
                .value.trim()

        };


        medicalRecords.unshift(newRecord);

        saveRecords();

        displayRecords(medicalRecords);

        recordsForm.reset();


        document.getElementById("recordMessage").textContent =
            "Medical record added successfully!";

    });


    // Search medical records
    searchRecords.addEventListener("input", function() {

        const searchText = searchRecords.value.toLowerCase();

        const filteredRecords = medicalRecords.filter(function(record) {

            return (
                record.title.toLowerCase().includes(searchText) ||
                record.category.toLowerCase().includes(searchText) ||
                record.description.toLowerCase().includes(searchText)
            );

        });

        displayRecords(filteredRecords);

    });


    // Delete a medical record
    recordsList.addEventListener("click", function(event) {

        const button = event.target.closest(".delete-record-button");

        if (!button) return;


        const recordId = button.dataset.id;

        const confirmed = confirm(
            "Are you sure you want to delete this record?"
        );

        if (!confirmed) return;


        medicalRecords = medicalRecords.filter(function(record) {

            return record.id !== recordId;

        });


        saveRecords();

        displayRecords(medicalRecords);

        document.getElementById("recordMessage").textContent =
            "Medical record deleted successfully!";

    });


    // Show previously saved records
    displayRecords(medicalRecords);

}

// =====================================
// MEDICINE TRACKER FUNCTIONALITY
// =====================================

if (document.getElementById("medicineForm")) {

    const medicineForm = document.getElementById("medicineForm");

    const medicineList = document.getElementById("medicineList");

    const searchMedicines = document.getElementById("searchMedicines");


    // Load saved medicines
    let medicines = JSON.parse(
        localStorage.getItem("mediConnectMedicines") || "[]"
    );


    // Save medicines
    function saveMedicines() {

        localStorage.setItem(
            "mediConnectMedicines",
            JSON.stringify(medicines)
        );

    }


    // Update summary cards
    function updateMedicineSummary() {

        const total = medicines.length;

        const completed = medicines.filter(
            medicine => medicine.completed
        ).length;

        const pending = total - completed;

        document.getElementById("totalMedicines").textContent = total;

        document.getElementById("completedMedicines").textContent =
            completed;

        document.getElementById("pendingMedicines").textContent =
            pending;

    }


    // Display medicine entries
    function displayMedicines(list) {

        medicineList.replaceChildren();

        if (list.length === 0) {

            const message = document.createElement("p");

            message.className = "medicine-empty";

            message.textContent = medicines.length === 0
                ? "No medicines added yet."
                : "No matching medicines found.";

            medicineList.appendChild(message);

            updateMedicineSummary();

            return;
        }


        list.forEach(function(medicine) {

            const entry = document.createElement("div");

            entry.className = "medicine-entry";

            if (medicine.completed) {
                entry.classList.add("medicine-completed");
            }


            const icon = document.createElement("div");

            icon.className = "medicine-entry-icon";

            icon.textContent = "💊";


            const info = document.createElement("div");

            info.className = "medicine-entry-info";


            const name = document.createElement("h3");

            name.textContent = medicine.name;


            const schedule = document.createElement("p");

            schedule.textContent =
                "Schedule: " + medicine.schedule;


            const dates = document.createElement("p");

            dates.textContent =
                "From " + medicine.startDate +
                " to " + medicine.endDate;


            const notes = document.createElement("p");

            notes.textContent = medicine.notes
                ? "Notes: " + medicine.notes
                : "No additional notes";


            info.append(name, schedule, dates, notes);


            const actions = document.createElement("div");

            actions.className = "medicine-entry-actions";


            const completeButton = document.createElement("button");

            completeButton.className = "complete-medicine";

            completeButton.type = "button";

            completeButton.dataset.id = medicine.id;

            completeButton.textContent = medicine.completed
                ? "Undo"
                : "Mark Complete";


            const deleteButton = document.createElement("button");

            deleteButton.className = "delete-medicine";

            deleteButton.type = "button";

            deleteButton.dataset.id = medicine.id;

            deleteButton.textContent = "Delete";


            actions.append(completeButton, deleteButton);

            entry.append(icon, info, actions);

            medicineList.appendChild(entry);

        });

        updateMedicineSummary();

    }


    // Add a new medicine
    medicineForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("medicineName").value.trim();

        const schedule = document.getElementById("medicineSchedule").value;

        const startDate = document.getElementById("startDate").value;

        const endDate = document.getElementById("endDate").value;

        const notes = document.getElementById("medicineNotes").value.trim();


        // Validate date range
        if (endDate < startDate) {

            document.getElementById("medicineMessage").textContent =
                "End date cannot be earlier than start date.";

            return;

        }


        const newMedicine = {

            id: Date.now().toString(),

            name: name,

            schedule: schedule,

            startDate: startDate,

            endDate: endDate,

            notes: notes,

            completed: false

        };


        medicines.unshift(newMedicine);

        saveMedicines();

        displayMedicines(medicines);

        medicineForm.reset();

        document.getElementById("medicineMessage").textContent =
            "Medicine entry added successfully!";

    });


    // Search medicines
    searchMedicines.addEventListener("input", function() {

        const searchText = searchMedicines.value.toLowerCase();

        const filteredMedicines = medicines.filter(function(medicine) {

            return (
                medicine.name.toLowerCase().includes(searchText) ||
                medicine.schedule.toLowerCase().includes(searchText)
            );

        });

        displayMedicines(filteredMedicines);

    });


    // Handle completion and deletion
    medicineList.addEventListener("click", function(event) {

        const completeButton =
            event.target.closest(".complete-medicine");

        const deleteButton =
            event.target.closest(".delete-medicine");


        // Mark complete or undo
        if (completeButton) {

            const id = completeButton.dataset.id;

            medicines = medicines.map(function(medicine) {

                if (medicine.id === id) {

                    return {
                        ...medicine,
                        completed: !medicine.completed
                    };

                }

                return medicine;

            });

            saveMedicines();

            displayMedicines(
                medicines.filter(medicine =>
                    medicine.name.toLowerCase().includes(
                        searchMedicines.value.toLowerCase()
                    ) ||
                    medicine.schedule.toLowerCase().includes(
                        searchMedicines.value.toLowerCase()
                    )
                )
            );

        }


        // Delete medicine
        if (deleteButton) {

            const id = deleteButton.dataset.id;

            const confirmed = confirm(
                "Are you sure you want to delete this medicine entry?"
            );

            if (!confirmed) return;

            medicines = medicines.filter(
                medicine => medicine.id !== id
            );

            saveMedicines();

            displayMedicines(
                medicines.filter(medicine =>
                    medicine.name.toLowerCase().includes(
                        searchMedicines.value.toLowerCase()
                    ) ||
                    medicine.schedule.toLowerCase().includes(
                        searchMedicines.value.toLowerCase()
                    )
                )
            );

            document.getElementById("medicineMessage").textContent =
                "Medicine entry deleted successfully!";

        }

    });


    // Display saved medicines on page load
    displayMedicines(medicines);

}

// MODULE 4: APPOINTMENT MANAGER

const appointmentForm = document.getElementById("appointmentForm");

if (appointmentForm) {

    const appointmentList = document.getElementById("appointmentList");
    const appointmentSearch = document.getElementById("appointmentSearch");

    let appointments = JSON.parse(
        localStorage.getItem("mediConnectAppointments")
    ) || [];

    function saveAppointments() {
        localStorage.setItem(
            "mediConnectAppointments",
            JSON.stringify(appointments)
        );
    }

    function renderAppointments(searchText = "") {
        appointmentList.textContent = "";

        const filteredAppointments = appointments.filter(appointment =>
            appointment.doctor.toLowerCase().includes(searchText) ||
            appointment.department.toLowerCase().includes(searchText)
        );

        if (filteredAppointments.length === 0) {
            const message = document.createElement("p");
            message.className = "empty-appointments";
            message.textContent = "No appointments found.";
            appointmentList.appendChild(message);
            return;
        }

        filteredAppointments.forEach(appointment => {
            const card = document.createElement("div");
            card.className = "appointment-card";

            const doctor = document.createElement("h3");
            doctor.textContent = appointment.doctor;

            const department = document.createElement("p");
            department.textContent = "Department: " + appointment.department;

            const date = document.createElement("p");
            date.textContent = "Date: " + appointment.date;

            const time = document.createElement("p");
            time.textContent = "Time: " + appointment.time;

            const reason = document.createElement("p");
            reason.textContent = "Reason: " + (appointment.reason || "Not specified");

            const cancelButton = document.createElement("button");
            cancelButton.className = "cancel-appointment";
            cancelButton.textContent = "Cancel Appointment";

            cancelButton.addEventListener("click", () => {
                appointments = appointments.filter(
                    item => item.id !== appointment.id
                );

                saveAppointments();
                renderAppointments(appointmentSearch.value.toLowerCase().trim());
            });

            card.append(
                doctor,
                department,
                date,
                time,
                reason,
                cancelButton
            );

            appointmentList.appendChild(card);
        });
    }

    appointmentForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const doctor = document.getElementById("doctorName").value.trim();
        const department = document.getElementById("department").value;
        const date = document.getElementById("appointmentDate").value;
        const time = document.getElementById("appointmentTime").value;
        const reason = document.getElementById("appointmentReason").value.trim();

        if (!doctor || !department || !date || !time) {
            alert("Please fill in all required fields.");
            return;
        }

        const appointment = {
            id: Date.now(),
            doctor,
            department,
            date,
            time,
            reason
        };

        appointments.push(appointment);
        saveAppointments();

        appointmentForm.reset();
        renderAppointments(appointmentSearch.value.toLowerCase().trim());

        alert("Appointment added successfully!");
    });

    appointmentSearch.addEventListener("input", function() {
        renderAppointments(this.value.toLowerCase().trim());
    });

    renderAppointments();
}

/* MODULE 5: HEALTH DASHBOARD */

const healthDashboard = document.querySelector(".health-dashboard");

if (healthDashboard) {

    // Load saved data
    const profile = JSON.parse(
        localStorage.getItem("mediConnectProfile")
    ) || {};

    const records = JSON.parse(
        localStorage.getItem("mediConnectRecords")
    ) || [];

    const medicines = JSON.parse(
        localStorage.getItem("mediConnectMedicines")
    ) || [];

    const appointments = JSON.parse(
        localStorage.getItem("mediConnectAppointments")
    ) || [];

    // Display patient's name
    document.getElementById("healthUserName").textContent =
        profile.name || "Patient";

    // Display module counts
    document.getElementById("recordCount").textContent =
        records.length;

    document.getElementById("medicineCount").textContent =
        medicines.length;

    document.getElementById("appointmentCount").textContent =
        appointments.length;

    // Display profile information
    const profileInfo = document.getElementById("healthProfileInfo");

    const profileFields = [
        ["Email", profile.email],
        ["Phone", profile.phone],
        ["Date of Birth", profile.dob],
        ["Gender", profile.gender],
        ["City", profile.city]
    ];

    profileInfo.textContent = "";

    if (!profile.name && !profile.email && !profile.phone) {
        const message = document.createElement("p");
        message.textContent = "No profile information available yet.";
        profileInfo.appendChild(message);
    } else {
        profileFields.forEach(([label, value]) => {
            if (value) {
                const row = document.createElement("p");
                row.className = "health-profile-row";
                row.textContent = label + ": " + value;
                profileInfo.appendChild(row);
            }
        });
    }

    // Wellness checklist
    const wellnessCheckboxes = document.querySelectorAll(
        ".wellness-item input"
    );

    const progressText = document.getElementById("wellnessProgress");

    function updateWellnessProgress() {
        let completed = 0;

        wellnessCheckboxes.forEach(checkbox => {
            if (checkbox.checked) {
                completed++;
            }
        });

        progressText.textContent =
            completed + " of " + wellnessCheckboxes.length +
            " completed";
    }

    // Restore saved checklist
    wellnessCheckboxes.forEach(checkbox => {
        const savedValue = localStorage.getItem(
            "mediConnect_" + checkbox.id
        );

        checkbox.checked = savedValue === "true";

        checkbox.addEventListener("change", function() {
            localStorage.setItem(
                "mediConnect_" + checkbox.id,
                checkbox.checked
            );

            updateWellnessProgress();
        });
    });

    updateWellnessProgress();
}

// MODULE 6: EMERGENCY HELP CENTER

const emergencyForm = document.getElementById(
    "emergencyContactForm"
);

if (emergencyForm) {

    const contactName = document.getElementById("contactName");
    const contactPhone = document.getElementById("contactPhone");
    const savedContact = document.getElementById(
        "savedEmergencyContact"
    );

    let emergencyContact = JSON.parse(
        localStorage.getItem("mediConnectEmergencyContact")
    );

    function renderEmergencyContact() {
        savedContact.textContent = "";

        if (!emergencyContact) {
            return;
        }

        const card = document.createElement("div");
        card.className = "saved-contact-card";

        const name = document.createElement("h3");
        name.textContent = emergencyContact.name;

        const phone = document.createElement("p");
        phone.textContent = "Phone: " + emergencyContact.phone;

        const callLink = document.createElement("a");
        callLink.href = "tel:" + emergencyContact.phone;
        callLink.textContent = "Call Contact";

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete Contact";
        deleteButton.type = "button";
        deleteButton.style.marginLeft = "15px";

        deleteButton.addEventListener("click", function() {
            emergencyContact = null;

            localStorage.removeItem(
                "mediConnectEmergencyContact"
            );

            renderEmergencyContact();
        });

        card.append(name, phone, callLink, deleteButton);
        savedContact.appendChild(card);
    }

    emergencyForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = contactName.value.trim();
        const phone = contactPhone.value.trim();

        if (!name || !phone) {
            alert("Please enter both name and phone number.");
            return;
        }

        if (!/^\+?[0-9\s-]{7,15}$/.test(phone)) {
            alert("Please enter a valid phone number.");
            return;
        }

        emergencyContact = { name, phone };

        localStorage.setItem(
            "mediConnectEmergencyContact",
            JSON.stringify(emergencyContact)
        );

        emergencyForm.reset();
        renderEmergencyContact();

        alert("Emergency contact saved!");
    });

    renderEmergencyContact();
}

/* MODULE 7: HEALTH ARTICLES */

const articleGrid = document.getElementById("articleGrid");

if (articleGrid) {

    const searchInput = document.getElementById("articleSearch");
    const categoryButtons = document.querySelectorAll(".category-btn");

    const reader = document.getElementById("articleReader");
    const readerTitle = document.getElementById("readerTitle");
    const readerCategory = document.getElementById("readerCategory");
    const readerContent = document.getElementById("readerContent");
    const closeArticle = document.getElementById("closeArticle");

    let selectedCategory = "All";

    const articles = [
        {
            id: 1,
            title: "Understanding Balanced Nutrition",
            category: "Nutrition",
            icon: "🥗",
            description: "Learn about different food groups and balanced meals.",
            content: "A balanced diet includes a variety of foods such as fruits, vegetables, whole grains, protein sources and dairy or suitable alternatives. Different foods provide different nutrients. Individual nutritional needs vary, so consult a qualified professional for personal dietary advice."
        },
        {
            id: 2,
            title: "Importance of Staying Hydrated",
            category: "Nutrition",
            icon: "💧",
            description: "Understand why water is important for everyday health.",
            content: "Water supports normal body functions, including temperature regulation and digestion. Hydration needs vary depending on activity, weather and individual health. Make water easily accessible throughout your day and follow professional advice if you have fluid restrictions."
        },
        {
            id: 3,
            title: "Benefits of Regular Physical Activity",
            category: "Fitness",
            icon: "🏃",
            description: "Explore how movement supports general wellbeing.",
            content: "Regular physical activity supports heart health, muscle function, sleep and general wellbeing. Activities can include walking, cycling, dancing or sports. Choose activities that are suitable for your abilities and circumstances."
        },
        {
            id: 4,
            title: "Understanding Mental Wellness",
            category: "Mental Wellness",
            icon: "🧠",
            description: "Learn about emotional wellbeing and everyday stress.",
            content: "Mental wellness includes emotional, psychological and social wellbeing. Supportive relationships, sufficient rest, enjoyable activities and healthy routines can contribute to wellbeing. If emotional difficulties affect daily life, consider speaking with a qualified mental health professional."
        },
        {
            id: 5,
            title: "Importance of Preventive Healthcare",
            category: "Prevention",
            icon: "🩺",
            description: "Discover the role of regular health checkups.",
            content: "Preventive healthcare includes appropriate screenings, vaccinations, regular checkups and discussions with healthcare professionals. The right preventive care depends on factors such as age, medical history and individual risk."
        },
        {
            id: 6,
            title: "Understanding Sleep and Rest",
            category: "Fitness",
            icon: "😴",
            description: "Explore the relationship between sleep and wellbeing.",
            content: "Sleep supports learning, memory, mood and normal body functions. A consistent sleep schedule and a comfortable sleeping environment can help support healthy sleep habits. Persistent sleep problems are worth discussing with a healthcare professional."
        },
        {
            id: 7,
            title: "Everyday Hygiene Practices",
            category: "Prevention",
            icon: "🧼",
            description: "Learn about simple hygiene habits.",
            content: "Handwashing with soap and clean water helps reduce the spread of germs. Good personal hygiene also includes appropriate food handling and keeping frequently touched surfaces clean."
        },
        {
            id: 8,
            title: "Building Healthy Daily Routines",
            category: "Mental Wellness",
            icon: "🌿",
            description: "Explore small habits that support everyday wellbeing.",
            content: "Daily routines can provide structure. Regular meals, rest, enjoyable activities, social connection and time outdoors may support general wellbeing. Choose realistic habits that work for your circumstances."
        }
    ];

    function renderArticles() {

        articleGrid.textContent = "";

        const searchText = searchInput.value.toLowerCase().trim();

        const filteredArticles = articles.filter(article => {

            const matchesCategory =
                selectedCategory === "All" ||
                article.category === selectedCategory;

            const matchesSearch =
                article.title.toLowerCase().includes(searchText) ||
                article.description.toLowerCase().includes(searchText) ||
                article.category.toLowerCase().includes(searchText);

            return matchesCategory && matchesSearch;
        });

        if (filteredArticles.length === 0) {
            const message = document.createElement("p");
            message.className = "no-articles";
            message.textContent = "No articles found.";
            articleGrid.appendChild(message);
            return;
        }

        filteredArticles.forEach(article => {

            const card = document.createElement("div");
            card.className = "article-card";

            const icon = document.createElement("span");
            icon.className = "article-icon";
            icon.textContent = article.icon;

            const category = document.createElement("small");
            category.textContent = article.category;

            const title = document.createElement("h3");
            title.textContent = article.title;

            const description = document.createElement("p");
            description.textContent = article.description;

            const readButton = document.createElement("button");
            readButton.textContent = "Read Article →";

            readButton.addEventListener("click", () => {
                readerTitle.textContent = article.title;
                readerCategory.textContent = article.category;
                readerContent.textContent = article.content;

                reader.hidden = false;
                reader.scrollIntoView({ behavior: "smooth" });
            });

            card.append(icon, category, title, description, readButton);
            articleGrid.appendChild(card);
        });
    }

    searchInput.addEventListener("input", renderArticles);

    categoryButtons.forEach(button => {

        button.addEventListener("click", function() {

            categoryButtons.forEach(btn =>
                btn.classList.remove("active")
            );

            this.classList.add("active");
            selectedCategory = this.dataset.category;

            reader.hidden = true;
            renderArticles();
        });
    });

    closeArticle.addEventListener("click", function() {
        reader.hidden = true;
        articleGrid.scrollIntoView({ behavior: "smooth" });
    });

    renderArticles();
}

/* MODULE 8: FEEDBACK & SUPPORT */

const feedbackForm = document.getElementById("feedbackForm");

if (feedbackForm) {

    const feedbackHistory = document.getElementById("feedbackHistory");

    let feedbackEntries = JSON.parse(
        localStorage.getItem("mediConnectFeedback")
    ) || [];

    function saveFeedback() {
        localStorage.setItem(
            "mediConnectFeedback",
            JSON.stringify(feedbackEntries)
        );
    }

    function renderFeedback() {

        feedbackHistory.textContent = "";

        if (feedbackEntries.length === 0) {
            const message = document.createElement("p");
            message.className = "empty-feedback";
            message.textContent = "You haven't submitted any feedback yet.";

            feedbackHistory.appendChild(message);
            return;
        }

        feedbackEntries.forEach(entry => {

            const card = document.createElement("div");
            card.className = "feedback-card";

            const name = document.createElement("h3");
            name.textContent = entry.name;

            const category = document.createElement("p");
            category.textContent = "Category: " + entry.category;

            const rating = document.createElement("p");
            rating.className = "feedback-rating";
            rating.textContent = "★".repeat(entry.rating) +
                "☆".repeat(5 - entry.rating);

            const message = document.createElement("p");
            message.textContent = entry.message;

            const date = document.createElement("p");
            date.textContent = "Submitted: " + entry.date;

            const deleteButton = document.createElement("button");
            deleteButton.className = "delete-feedback";
            deleteButton.textContent = "Delete";

            deleteButton.addEventListener("click", function() {

                feedbackEntries = feedbackEntries.filter(
                    item => item.id !== entry.id
                );

                saveFeedback();
                renderFeedback();
            });

            card.append(
                name,
                category,
                rating,
                message,
                date,
                deleteButton
            );

            feedbackHistory.appendChild(card);
        });
    }

    feedbackForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("feedbackName").value.trim();
        const category = document.getElementById("feedbackCategory").value;
        const message = document.getElementById("feedbackMessage").value.trim();

        const selectedRating = document.querySelector(
            'input[name="rating"]:checked'
        );

        if (!selectedRating) {
            alert("Please select a star rating.");
            return;
        }

        if (!name || !category || !message) {
            alert("Please complete all required fields.");
            return;
        }

        const newFeedback = {
            id: Date.now(),
            name: name,
            category: category,
            rating: Number(selectedRating.value),
            message: message,
            date: new Date().toLocaleDateString()
        };

        feedbackEntries.unshift(newFeedback);

        saveFeedback();
        feedbackForm.reset();
        renderFeedback();

        alert("Thank you! Your feedback has been saved.");
    });

    renderFeedback();
}
