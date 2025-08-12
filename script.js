const proceedBtn = document.getElementById("proceedBtn");
const rightSection = document.getElementById("rightSection");

proceedBtn.addEventListener("click", function () {
    const department = document.getElementById("department").value;

    if (!department) {
        alert("Please select a department first.");
        return;
    }

    // Load form dynamically in the right section
    rightSection.innerHTML = `
        <h2>Validation Form</h2>
        <form id="validationForm">
            <input type="text" id="fullName" placeholder="Full Name" required>
            <input type="text" id="phone" placeholder="Phone (10 digits)" required>
            <input type="text" id="email" placeholder="Email" required>

            <div class="form-group">
                <label>Gender:</label>
                <div class="inline-options">
                    <label><input type="radio" name="gender" value="Male"> Male</label>
                    <label><input type="radio" name="gender" value="Female"> Female</label>
                </div>
            </div>

            <div class="form-group">
                <label>Services:</label>
                <div class="inline-options">
                    <label><input type="checkbox" name="service" value="First visit"> First visit</label>
                    <label><input type="checkbox" name="service" value="Follow up"> Follow up</label>
                    <label><input type="checkbox" name="service" value="Emergency"> Emergency</label>
                </div>
            </div>

            <button type="submit">Submit</button>
        </form>
    `;

    // Make checkboxes mutually exclusive
    document.querySelectorAll('input[name="service"]').forEach(cb => {
        cb.addEventListener("change", function () {
            if (this.checked) {
                document.querySelectorAll('input[name="service"]').forEach(other => {
                    if (other !== this) other.checked = false;
                });
            }
        });
    });

    // Form submission validation
    document.getElementById("validationForm").addEventListener("submit", function (e) {
        e.preventDefault();

        const phone = document.getElementById("phone").value.trim();
        const email = document.getElementById("email").value.trim();
        const services = Array.from(document.querySelectorAll('input[name="service"]:checked')).map(s => s.value);

        if (!/^\d{10}$/.test(phone)) {
            alert("Phone must be exactly 10 digits.");
            return;
        }

        if (!/^[A-Za-z]{2}\d{4}@srmist\.edu\.in$/.test(email)) {
            alert("Email must be SRM Mail ID");
            return;
        }

        if (services.length === 0) {
            alert("Please select a service.");
            return;
        }

        const department = document.getElementById("department").value;

        if (services[0] === "Emergency") {
            alert(`${department} specialist will contact you immediately.`);
        } else {
            alert(`${department} specialist will contact you as soon as possible.`);
        }

        this.reset();
    });
});
