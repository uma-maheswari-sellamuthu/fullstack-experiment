
function calculateAge() {
    let dob = document.getElementById("dob").value;
    if (dob === "") return;

    let birthDate = new Date(dob);
    let today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();
    let m = today.getMonth() - birthDate.getMonth();

    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }

    document.getElementById("age").value = age;
}

function validateForm() {

    // Clear errors
    document.querySelectorAll(".error").forEach(e => e.innerHTML = "");

    let name = document.getElementById("name").value.trim();
    let parent = document.getElementById("parent").value.trim();
    let dob = document.getElementById("dob").value;
    let age = document.getElementById("age").value;
    let gender = document.getElementById("gender").value;
    let email = document.getElementById("email").value.trim();
    let voterId = document.getElementById("voterId").value.trim();
    let mobile = document.getElementById("mobile").value.trim();
    let address = document.getElementById("address").value.trim();
    let aadhaar = document.getElementById("aadhaar").value.trim();
    let state = document.getElementById("state").value.trim();
    let district = document.getElementById("district").value.trim();
    let pincode = document.getElementById("pincode").value.trim();

    let valid = true;

    if (name === "") {
        nameError.innerHTML = "Name required";
        valid = false;
    }

    if (parent === "") {
        parentError.innerHTML = "Parent name required";
        valid = false;
    }

    if (dob === "") {
        dobError.innerHTML = "DOB required";
        valid = false;
    }

    if (age < 18) {
        ageError.innerHTML = "Age must be 18 or above";
        valid = false;
    }

    if (gender === "") {
        genderError.innerHTML = "Select gender";
        valid = false;
    }

    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        emailError.innerHTML = "Invalid email";
        valid = false;
    }

    let voterPattern = /^[A-Z]{3}[0-9]{7}$/;
    if (!voterPattern.test(voterId)) {
        voterError.innerHTML = "Invalid Voter ID";
        valid = false;
    }

    let mobilePattern = /^[6-9][0-9]{9}$/;
    if (!mobilePattern.test(mobile)) {
        mobileError.innerHTML = "Invalid mobile number";
        valid = false;
    }

    if (address === "") {
        addressError.innerHTML = "Address required";
        valid = false;
    }
    let aadhaarPattern = /^[2-9][0-9]{11}$/;
    if (!aadhaarPattern.test(aadhaar)) {
        aadhaarError.innerHTML = "Invalid Aadhaar number";
        valid = false;
    }
    if (state === "") {
        stateError.innerHTML = "State required";
        valid = false;
    }  
    if (district === "") {
        districtError.innerHTML = "District required";
        valid = false;
    }
    let pincodePattern = /^[1-9][0-9]{5}$/;
    if (!pincodePattern.test(pincode)) {
        pincodeError.innerHTML = "Invalid Pincode";
        valid = false;
    }

    // DISPLAY DATA
    if (valid) {
        document.getElementById("rName").innerText = name;
        document.getElementById("rParent").innerText = parent;
        document.getElementById("rDob").innerText = dob;
        document.getElementById("rAge").innerText = age;
        document.getElementById("rGender").innerText = gender;
        document.getElementById("rEmail").innerText = email;
        document.getElementById("rVoter").innerText = voterId;
        document.getElementById("rMobile").innerText = mobile;
        document.getElementById("rAddress").innerText = address;
        document.getElementById("rAadhaar").innerText = aadhaar;
        document.getElementById("rState").innerText = state;
        document.getElementById("rDistrict").innerText = district;
        document.getElementById("rPincode").innerText = pincode;

        document.getElementById("result").style.display = "block";
    }

    return false; // prevent page refresh
}
