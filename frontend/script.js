
const API_URL = "http://localhost:50000/api";

// ==================== LOGIN ====================

const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", async (event) => {
        event.preventDefault();


        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;

        try {
            const response = await fetch(`${API_URL}/auth/login`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ email, password })
            });

            const data = await response.json();

            if (!response.ok) {
                alert(data.message || "Login failed.");
                return;
            }

            localStorage.setItem("token", data.token);
            localStorage.setItem("user", JSON.stringify(data.user));

            alert("Login successful!");
            window.location.href = "dashboard.html";

        } catch (error) {
            console.error(error);
            alert("Unable to connect to the server.");
        }
    });
}


// ==================== REGISTER ====================

const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;
        const role = document.getElementById("role").value;

        try {
            const response = await fetch(`${API_URL}/auth/register`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ name, email, password, role })
            });

            const data = await response.json();

            if (!response.ok) {
                alert(data.message || "Registration failed.");
                return;
            }

            alert("Registration successful! Please log in.");
            window.location.href = "login.html";

        } catch (error) {
            console.error(error);
            alert("Unable to connect to the server.");
        }
    });
}


// ==================== DASHBOARD ====================

const welcomeMessage = document.getElementById("welcomeMessage");
const logoutBtn = document.getElementById("logoutBtn");

if (welcomeMessage) {
    const token = localStorage.getItem("token");
    const userData = localStorage.getItem("user");

    if (!token || !userData) {
        window.location.href = "login.html";
    } else {
        const user = JSON.parse(userData);
        welcomeMessage.textContent =
            `Welcome, ${user.name}! Role: ${user.role}`;
    }
}

if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        window.location.href = "login.html";
    });
}


// ==================== COMMON HELPERS ====================

function getToken() {
    const token = localStorage.getItem("token");

    if (!token) {
        window.location.href = "login.html";
        return null;
    }

    return token;
}

async function apiRequest(url, options = {}) {
    const token = getToken();

    if (!token) {
        throw new Error("Please log in first.");
    }

    const response = await fetch(url, {
        ...options,
        headers: {
            ...(options.body ? { "Content-Type": "application/json" } : {}),
            ...options.headers,
            "Authorization": `Bearer ${token}`
        }
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Request failed.");
    }

    return data;
}


// ==================== READ DONORS ====================

async function loadDonors() {
    const donorContainer = document.getElementById("donorContainer");

    if (!donorContainer) return;

    donorContainer.textContent = "Loading donors...";

    try {
        const data = await apiRequest(`${API_URL}/donors`);

        donorContainer.innerHTML = "";

        const donors = data.donors || [];

        if (donors.length === 0) {
            donorContainer.textContent = "No donors found.";
            return;
        }

        donors.forEach((donor) => {
            const card = document.createElement("div");
            card.className = "module-card";

            const title = document.createElement("h3");
            title.textContent = donor.name;

            const details = document.createElement("p");
            details.textContent =
                `Blood Group: ${donor.bloodGroup} | Age: ${donor.age} | Gender: ${donor.gender} | Phone: ${donor.phone}`;

            const email = document.createElement("p");
            email.textContent = `Email: ${donor.email || "N/A"}`;

            const address = document.createElement("p");
            address.textContent = `Address: ${donor.address || "N/A"}`;

            const editButton = document.createElement("button");
            editButton.textContent = "Edit";
            editButton.addEventListener("click", () => editDonor(donor));

            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";
            deleteButton.style.marginLeft = "10px";
            deleteButton.addEventListener("click", () => deleteDonor(donor._id));

            card.append(title, details, email, address, editButton, deleteButton);
            donorContainer.appendChild(card);
        });

    } catch (error) {
        console.error(error);
        donorContainer.textContent = error.message;
    }
}

if (document.getElementById("donorContainer")) {
    loadDonors();
}


// ==================== CREATE DONOR (POST) ====================

const donorForm = document.getElementById("donorForm");

if (donorForm) {
    donorForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const donorData = {
            name: document.getElementById("donorName").value.trim(),
            age: Number(document.getElementById("donorAge").value),
            gender: document.getElementById("donorGender").value.trim(),
            bloodGroup: document.getElementById("donorBloodGroup").value.trim(),
            phone: document.getElementById("donorPhone").value.trim(),
            email: document.getElementById("donorEmail").value.trim(),
            city: document.getElementById("donorCity").value.trim()
        };

        const data = await fetch(
            "http://localhost:50000/api/donors",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                },
                body: JSON.stringify(donorData)
            }
        );

        const result = await data.json();

        if (!data.ok) {
            console.error("Donor creation failed:", result);
            alert(result.error || result.message || "Failed to create donor");
            return;
        }

        alert("Donor created successfully!");
    });
}


// ==================== UPDATE DONOR (PUT) ====================

async function editDonor(donor) {
    const name = prompt("Enter donor name:", donor.name);
    if (name === null) return;

    const ageInput = prompt("Enter donor age:", donor.age);
    if (ageInput === null) return;

    const gender = prompt("Enter donor gender:", donor.gender);
    if (gender === null) return;

    const bloodGroup = prompt(
        "Enter blood group:",
        donor.bloodGroup
    );
    if (bloodGroup === null) return;

    const phone = prompt("Enter phone number:", donor.phone);
    if (phone === null) return;

    const email = prompt("Enter email:", donor.email || "");
    if (email === null) return;

    const address = prompt("Enter address:", donor.address || "");
    if (address === null) return;

    const age = Number(ageInput);

    if (!name.trim() || !gender.trim() || !bloodGroup.trim()
        || !phone.trim() || !Number.isFinite(age) || age <= 0) {
        alert("Please enter valid donor details.");
        return;
    }

    const updatedDonor = {
        name: name.trim(),
        age,
        gender: gender.trim(),
        bloodGroup: bloodGroup.trim(),
        phone: phone.trim(),
        email: email.trim(),
        address: address.trim()
    };

    try {
        const data = await apiRequest(
            `${API_URL}/donors/${donor._id}`,
            {
                method: "PUT",
                body: JSON.stringify(updatedDonor)
            }
        );

        alert(data.message || "Donor updated successfully!");
        await loadDonors();

    } catch (error) {
        console.error(error);
        alert(error.message);
    }
}


// ==================== DELETE DONOR ====================

async function deleteDonor(id) {
    if (!confirm("Are you sure you want to delete this donor?")) {
        return;
    }

    try {
        const data = await apiRequest(`${API_URL}/donors/${id}`, {
            method: "DELETE"
        });

        alert(data.message || "Donor deleted successfully!");
        await loadDonors();

    } catch (error) {
        console.error(error);
        alert(error.message);
    }
}


// ==================== READ BLOOD STOCK ====================

async function loadBloodStock() {
    const container = document.getElementById("stockContainer");
    if (!container) return;

    container.textContent = "Loading blood stock...";

    try {
        const data = await apiRequest(`${API_URL}/blood-stock`);
        container.innerHTML = "";

        const stocks = data.bloodStocks || [];

        if (stocks.length === 0) {
            container.textContent = "No blood stock found.";
            return;
        }

        stocks.forEach((stock) => {
            const card = document.createElement("div");
            card.className = "module-card";

            const title = document.createElement("h3");
            title.textContent = stock.bloodGroup;

            const units = document.createElement("p");
            units.textContent = `Units Available: ${stock.units}`;

            const hospital = document.createElement("p");
            hospital.textContent =
                `Hospital: ${stock.hospital?.name || "N/A"}`;

            card.append(title, units, hospital);
            container.appendChild(card);
        });

    } catch (error) {
        console.error(error);
        container.textContent = error.message;
    }
}

if (document.getElementById("stockContainer")) {
    loadBloodStock();
}


// ==================== READ HOSPITALS ====================


async function loadHospitals() {
    const container = document.getElementById("hospitalContainer");
    if (!container) return;

    try {
        const response = await apiRequest(`${API_URL}/hospitals`);
        const hospitals = response.hospitals;

        container.innerHTML = "";

        if (!hospitals.length) {
            container.textContent = "No hospitals found.";
            return;
        }

        hospitals.forEach((hospital) => {
            const card = document.createElement("div");
            card.className = "card";

            const name = document.createElement("h3");
            name.textContent = hospital.name;

            const details = document.createElement("p");
            details.textContent =
                `Address: ${hospital.address || "N/A"} | ` +
                `City: ${hospital.city || "N/A"} | ` +
                `Phone: ${hospital.phone || "N/A"}`;

            const editButton = document.createElement("button");
            editButton.textContent = "Edit";
            editButton.addEventListener("click", () => editHospital(hospital));

            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";
            deleteButton.addEventListener("click", () =>
                deleteHospital(hospital._id)
            );

            card.append(name, details, editButton, deleteButton);
            container.appendChild(card);
        });
    } catch (error) {
        console.error(error);
        container.textContent = error.message;
    }
}


// ==================== READ DONATIONS ====================


async function loadDonations() {
    const container = document.getElementById("donationContainer");
    if (!container) return;

    container.textContent = "Loading donations...";

    try {
        const response = await apiRequest(`${API_URL}/donations`);
        const donations = response.donations || [];

        container.innerHTML = "";

        if (donations.length === 0) {
            container.textContent = "No donations found.";
            return;
        }

        donations.forEach((donation) => {
            const card = document.createElement("div");
            card.className = "card";

            const heading = document.createElement("h3");
            heading.textContent = `Blood Group: ${donation.bloodGroup}`;

            const details = document.createElement("p");
            details.textContent =
                `Donor: ${donation.donor?.name || donation.donor?._id || "N/A"} | ` +
                `Hospital: ${donation.hospital?.name || donation.hospital?._id || "N/A"} | ` +
                `Units: ${donation.units} | ` +
                `Date: ${donation.donationDate ? new Date(donation.donationDate).toLocaleDateString() : "N/A"}`;

            const editButton = document.createElement("button");
            editButton.textContent = "Edit";
            editButton.addEventListener("click", () => editDonation(donation));

            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";
            deleteButton.addEventListener("click", () => deleteDonation(donation._id));

            card.append(heading, details, editButton, deleteButton);
            container.appendChild(card);
        });
    } catch (error) {
        console.error(error);
        container.textContent = error.message;
    }
}

async function editDonation(donation) {
    const donorId = prompt(
        "Donor MongoDB ID:",
        donation.donor?._id || donation.donor || ""
    );
    if (donorId === null) return;

    const hospitalId = prompt(
        "Hospital MongoDB ID:",
        donation.hospital?._id || donation.hospital || ""
    );
    if (hospitalId === null) return;

    const bloodGroup = prompt("Blood Group:", donation.bloodGroup);
    if (bloodGroup === null) return;

    const units = prompt("Units Donated:", donation.units);
    if (units === null) return;

    const donationDate = prompt(
        "Donation Date (YYYY-MM-DD):",
        donation.donationDate
            ? new Date(donation.donationDate).toISOString().slice(0, 10)
            : ""
    );
    if (donationDate === null) return;

    const updatedData = {
        donor: donorId.trim(),
        hospital: hospitalId.trim(),
        bloodGroup: bloodGroup.trim(),
        units: Number(units)
    };

    if (donationDate.trim()) {
        updatedData.donationDate = donationDate.trim();
    }

    if (!updatedData.donor || !updatedData.hospital ||
        !updatedData.bloodGroup || !Number.isInteger(updatedData.units) ||
        updatedData.units < 1) {
        alert("Please enter valid donation details.");
        return;
    }

    try {
        const result = await apiRequest(
            `${API_URL}/donations/${donation._id}`,
            {
                method: "PUT",
                body: JSON.stringify(updatedData)
            }
        );

        alert(result.message || "Donation updated successfully!");
        await loadDonations();
    } catch (error) {
        console.error(error);
        alert(error.message);
    }
}



// ==================== READ BLOOD REQUESTS ====================


async function loadBloodRequests() {
    const container = document.getElementById("requestContainer");
    if (!container) return;

    container.textContent = "Loading blood requests...";

    try {
        const data = await apiRequest(`${API_URL}/blood-requests`);
        container.innerHTML = "";

        const requests = data.bloodRequests || [];

        if (requests.length === 0) {
            container.textContent = "No blood requests found.";
            return;
        }

        requests.forEach((request) => {
            const card = document.createElement("div");
            card.className = "module-card";

            const title = document.createElement("h3");
            title.textContent = request.bloodGroup;

            const hospital = document.createElement("p");
            hospital.textContent =
                `Hospital: ${request.hospital?.name || "N/A"}`;

            const units = document.createElement("p");
            units.textContent = `Units Required: ${request.units}`;

            const reason = document.createElement("p");
            reason.textContent = `Reason: ${request.reason || "N/A"}`;

            const status = document.createElement("p");
            status.textContent = `Status: ${request.status}`;

            const date = document.createElement("p");
            date.textContent =
                `Request Date: ${request.requestDate || "N/A"}`;

            const editButton = document.createElement("button");
            editButton.textContent = "Edit";
            editButton.addEventListener("click", () => {
                editBloodRequest(request);
            });
            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";

            deleteButton.addEventListener("click", () => {
                deleteBloodRequest(request._id);
            });

            card.append(
                title, hospital, units, reason, status, date, editButton
            );
            container.appendChild(card);
        });
    } catch (error) {
        console.error(error);
        container.textContent = error.message;
    }
}

if (document.getElementById("requestContainer")) {
    loadBloodRequests();
}



// ==================== READ DISTRIBUTIONS ====================

async function loadDistributions() {
    const container = document.getElementById("distributionContainer");
    if (!container) return;

    container.textContent = "Loading distributions...";

    try {
        const data = await apiRequest(`${API_URL}/distributions`);
        container.innerHTML = "";

        const distributions = data.distributions || [];

        if (distributions.length === 0) {
            container.textContent = "No distributions found.";
            return;
        }

        distributions.forEach((distribution) => {
            const card = document.createElement("div");
            card.className = "module-card";

            const title = document.createElement("h3");
            title.textContent = distribution.bloodGroup;

            const hospital = document.createElement("p");
            hospital.textContent =
                `Hospital: ${distribution.hospital?.name || "N/A"}`;

            const units = document.createElement("p");
            units.textContent = `Units: ${distribution.units}`;

            const status = document.createElement("p");
            status.textContent = `Status: ${distribution.status}`;

            const date = document.createElement("p");
            date.textContent =
                `Distribution Date: ${distribution.distributionDate || "N/A"}`;

            card.append(title, hospital, units, status, date);
            container.appendChild(card);
        });

    } catch (error) {
        console.error(error);
        container.textContent = error.message;
    }
}

if (document.getElementById("distributionContainer")) {
    loadDistributions();
}


const hospitalForm = document.getElementById("hospitalForm");

if (hospitalForm) {
    hospitalForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const hospitalData = {
            name: document.getElementById("hospitalName").value.trim(),
            address: document.getElementById("hospitalAddress").value.trim(),
            city: document.getElementById("hospitalCity").value.trim(),
            phone: document.getElementById("hospitalPhone").value.trim(),
            email: document.getElementById("hospitalEmail").value.trim(),
            registrationNumber: document
                .getElementById("hospitalRegistrationNumber")
                .value.trim(),
            contactPerson: document.getElementById("hospitalContactPerson").value.trim()
        };

        try {
            const data = await apiRequest(`${API_URL}/hospitals`, {
                method: "POST",
                body: JSON.stringify(hospitalData)
            });

            alert(data.message || "Hospital added successfully!");

            hospitalForm.reset();

            if (typeof loadHospitals === "function") {
                await loadHospitals();
            }

        } catch (error) {
            console.error("Hospital creation failed:", error);
            alert("Hospital creation failed: " + error.message);
        }
    });
}

async function editHospital(hospital) {
    const name = prompt("Hospital name:", hospital.name);
    if (name === null) return;

    const address = prompt("Address:", hospital.address || "");
    if (address === null) return;

    const city = prompt("City:", hospital.city || "");
    if (city === null) return;

    const phone = prompt("Phone:", hospital.phone || "");
    if (phone === null) return;

    const email = prompt("Email:", hospital.email || "");
    if (email === null) return;

    const contactPerson = prompt(
        "Contact person:",
        hospital.contactPerson || ""
    );
    if (contactPerson === null) return;

    const hospitalData = {
        name: name.trim(),
        address: address.trim(),
        city: city.trim(),
        phone: phone.trim(),
        email: email.trim(),
        contactPerson: contactPerson.trim()
    };

    try {
        const result = await apiRequest(
            `${API_URL}/hospitals/${hospital._id}`,
            {
                method: "PUT",
                body: JSON.stringify(hospitalData)
            }
        );

        alert(result.message || "Hospital updated successfully!");
        await loadHospitals();
    } catch (error) {
        console.error(error);
        alert(error.message);
    }
}

async function deleteHospital(id) {
    const confirmed = confirm(
        "Are you sure you want to delete this hospital?"
    );

    if (!confirmed) return;

    try {
        const result = await apiRequest(
            `${API_URL}/hospitals/${id}`,
            { method: "DELETE" }
        );

        alert(result.message || "Hospital deleted successfully!");
        await loadHospitals();
    } catch (error) {
        console.error(error);
        alert(error.message);
    }
}

const donationForm = document.getElementById("donationForm");

if (donationForm) {
    donationForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const donationDate =
            document.getElementById("donationDate").value;

        const donationData = {
            donor: document.getElementById("donorId").value.trim(),
            hospital: document.getElementById("hospitalId").value.trim(),
            bloodGroup: document.getElementById("donationBloodGroup").value,
            units: Number(document.getElementById("unitsDonated").value)
        };

        if (donationDate) {
            donationData.donationDate = donationDate;
        }

        try {
            const result = await apiRequest(`${API_URL}/donations`, {
                method: "POST",
                body: JSON.stringify(donationData)
            });

            alert(result.message || "Donation recorded successfully!");

            donationForm.reset();
            await loadDonations();
        } catch (error) {
            console.error(error);
            alert(error.message);
        }
    });
}

async function deleteDonation(id) {
    const confirmed = confirm(
        "Are you sure you want to delete this donation?"
    );

    if (!confirmed) return;

    try {
        const result = await apiRequest(
            `${API_URL}/donations/${id}`,
            {
                method: "DELETE"
            }
        );

        alert(result.message || "Donation deleted successfully!");
        await loadDonations();
    } catch (error) {
        console.error(error);
        alert(error.message);
    }
}

async function editBloodRequest(request) {
    const hospitalId = prompt(
        "Hospital MongoDB ID:",
        request.hospital?._id || ""
    );
    if (hospitalId === null) return;

    const bloodGroup = prompt(
        "Blood Group:",
        request.bloodGroup
    );
    if (bloodGroup === null) return;

    const units = prompt(
        "Units Required:",
        request.units
    );
    if (units === null) return;

    const reason = prompt(
        "Reason:",
        request.reason || ""
    );
    if (reason === null) return;

    const status = prompt(
        "Status (Pending, Approved, Rejected, Fulfilled):",
        request.status || "Pending"
    );
    if (status === null) return;

    const updatedData = {
        hospital: hospitalId.trim(),
        bloodGroup: bloodGroup.trim(),
        units: Number(units),
        reason: reason.trim(),
        status: status.trim()
    };

    if (
        !updatedData.hospital ||
        !updatedData.bloodGroup ||
        !Number.isInteger(updatedData.units) ||
        updatedData.units < 1 ||
        !updatedData.status
    ) {
        alert("Please enter valid blood request details.");
        return;
    }

    try {
        const result = await apiRequest(
            `${API_URL}/blood-requests/${request._id}`,
            {
                method: "PUT",
                body: JSON.stringify(updatedData)
            }
        );

        alert(result.message || "Blood request updated successfully!");
        await loadBloodRequests();
    } catch (error) {
        console.error(error);
        alert(error.message);
    }
}
async function deleteBloodRequest(id) {
    const confirmed = confirm(
        "Are you sure you want to delete this blood request?"
    );

    if (!confirmed) return;

    try {
        const result = await apiRequest(
            `${API_URL}/blood-requests/${id}`,
            {
                method: "DELETE"
            }
        );

        alert(result.message || "Blood request deleted successfully!");

        await loadBloodRequests();
    } catch (error) {
        console.error(error);
        alert(error.message);
    }
}

const distributionForm = document.getElementById("distributionForm");

if (distributionForm) {
    distributionForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const distributionData = {
            bloodRequest: document
                .getElementById("distributionRequest").value.trim(),
            hospital: document
                .getElementById("distributionHospital").value.trim(),
            bloodGroup: document
                .getElementById("distributionBloodGroup").value,
            units: Number(
                document.getElementById("distributionUnits").value
            ),
            status: document
                .getElementById("distributionStatus").value
        };

        const date = document.getElementById("distributionDate").value;

        if (date) {
            distributionData.distributionDate = date;
        }

        if (
            !distributionData.bloodRequest ||
            !distributionData.hospital ||
            !distributionData.bloodGroup ||
            !Number.isInteger(distributionData.units) ||
            distributionData.units < 1
        ) {
            alert("Please enter valid distribution details.");
            return;
        }

        try {
            const result = await apiRequest(`${API_URL}/distributions`, {
                method: "POST",
                body: JSON.stringify(distributionData)
            });

            alert(result.message || "Distribution created successfully!");

            distributionForm.reset();

            if (typeof loadDistributions === "function") {
                await loadDistributions();
            }
        } catch (error) {
            console.error(error);
            alert(error.message);
        }
    });
}
