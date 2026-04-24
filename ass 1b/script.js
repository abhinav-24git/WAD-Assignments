document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('registrationForm');
    
    // Form fields
    const fields = {
        firstName: { element: document.getElementById('firstName'), error: document.getElementById('firstNameError'), validate: validateFirstName },
        lastName: { element: document.getElementById('lastName'), error: document.getElementById('lastNameError'), validate: validateLastName },
        email: { element: document.getElementById('email'), error: document.getElementById('emailError'), validate: validateEmail },
        phone: { element: document.getElementById('phone'), error: document.getElementById('phoneError'), validate: validatePhone },
        password: { element: document.getElementById('password'), error: document.getElementById('passwordError'), validate: validatePassword },
        confirmPassword: { element: document.getElementById('confirmPassword'), error: document.getElementById('confirmPasswordError'), validate: validateConfirmPassword },
        gender: { element: document.getElementById('gender'), error: document.getElementById('genderError'), validate: validateGender },
        dob: { element: document.getElementById('dob'), error: document.getElementById('dobError'), validate: validateDob },
        address: { element: document.getElementById('address'), error: document.getElementById('addressError'), validate: validateAddress },
    };

    // Validation Functions
    function validateFirstName(value) {
        if (!value.trim()) return "First name is required";
        if (value.trim().length < 2) return "First name must be at least 2 characters";
        return "";
    }

    function validateLastName(value) {
        if (!value.trim()) return "Last name is required";
        if (value.trim().length < 2) return "Last name must be at least 2 characters";
        return "";
    }

    function validateEmail(value) {
        if (!value.trim()) return "Email is required";
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) return "Please enter a valid email address";
        return "";
    }

    function validatePhone(value) {
        if (!value.trim()) return "Phone number is required";
        const phoneRegex = /^\d{10}$/;
        if (!phoneRegex.test(value)) return "Please enter a valid 10-digit phone number";
        return "";
    }

    function validatePassword(value) {
        if (!value) return "Password is required";
        if (value.length < 6) return "Password must be at least 6 characters";
        return "";
    }

    function validateConfirmPassword(value) {
        if (!value) return "Please confirm your password";
        if (value !== fields.password.element.value) return "Passwords do not match";
        return "";
    }

    function validateGender(value) {
        if (!value) return "Please select a gender";
        return "";
    }

    function validateDob(value) {
        if (!value) return "Date of Birth is required";
        const today = new Date();
        const birthDate = new Date(value);
        if (birthDate > today) return "Date of Birth cannot be in the future";
        return "";
    }

    function validateAddress(value) {
        if (!value.trim()) return "Address is required";
        if (value.trim().length < 10) return "Address must be at least 10 characters";
        return "";
    }

    // Add event listeners for real-time validation
    for (const key in fields) {
        fields[key].element.addEventListener('input', () => {
            validateField(key);
            if (key === 'password' && fields.confirmPassword.element.value) {
                validateField('confirmPassword');
            }
        });
        fields[key].element.addEventListener('blur', () => {
            validateField(key);
        });
    }

    function validateField(key) {
        const field = fields[key];
        const errorMessage = field.validate(field.element.value);
        
        if (errorMessage) {
            field.element.classList.remove('valid');
            field.element.classList.add('invalid');
            field.error.textContent = errorMessage;
            return false;
        } else {
            field.element.classList.remove('invalid');
            field.element.classList.add('valid');
            field.error.textContent = "";
            return true;
        }
    }

    function validateAll() {
        let isValid = true;
        for (const key in fields) {
            if (!validateField(key)) {
                isValid = false;
            }
        }
        return isValid;
    }

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        if (!validateAll()) {
            return;
        }

        const submitBtn = document.getElementById('submitBtn');
        const btnText = document.getElementById('btnText');
        const spinner = document.getElementById('spinner');

        // Prepare data
        const formData = {
            id: Date.now().toString(),
            firstName: fields.firstName.element.value.trim(),
            lastName: fields.lastName.element.value.trim(),
            email: fields.email.element.value.trim(),
            phone: fields.phone.element.value.trim(),
            gender: fields.gender.element.value,
            dob: fields.dob.element.value,
            address: fields.address.element.value.trim(),
            registeredAt: new Date().toISOString()
        };

        // UI Loading state
        submitBtn.disabled = true;
        btnText.style.display = 'none';
        spinner.style.display = 'block';

        try {
            // Using a dummy POST API call to simulate AJAX POST method as requested
            const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });

            if (!response.ok) throw new Error('Network response was not ok');

            const result = await response.json();
            console.log('AJAX POST Successful:', result);

            // Save to Local Storage
            const existingData = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
            existingData.push(formData);
            localStorage.setItem('registeredUsers', JSON.stringify(existingData));

            // Redirect to list page
            window.location.href = 'list.html';

        } catch (error) {
            console.error('Error submitting form:', error);
            alert('Failed to register. Please try again.');
        } finally {
            // Revert UI Loading state
            submitBtn.disabled = false;
            btnText.style.display = 'block';
            spinner.style.display = 'none';
        }
    });
});
