/**
 * TurfSpot Client Script
 * Handles date picker restrictions, dynamic time-slot generation,
 * validation, and transparent ajax file submissions.
 */

document.addEventListener('DOMContentLoaded', () => {
    const bookingForm = document.getElementById('bookingForm');
    const dateInput = document.getElementById('booking_date');
    const slotSelect = document.getElementById('time_slot');
    const errorContainer = document.getElementById('formErrors');
    const successContainer = document.getElementById('formSuccess');

    // Scroll CTA Smooth Scroll
    const ctaButton = document.getElementById('ctaScrollButton');
    if (ctaButton) {
        ctaButton.addEventListener('click', (e) => {
            e.preventDefault();
            const formSection = document.getElementById('booking-form');
            if (formSection) {
                formSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    // 1. Set min date today
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.setAttribute('min', today);
    }

    // 2. Generate time slots dynamically (10:00 AM - 11:00 PM in 1-hour increments)
    function generateTimeSlots() {
        if (!slotSelect) return;
        slotSelect.innerHTML = '<option value="">-- Choose a Time Slot --</option>';
        
        let startHour = 10; // 10:00 AM
        const endHour = 23;  // 11:00 PM

        for (let hour = startHour; hour < endHour; hour++) {
            const startStr = formatHour(hour);
            const endStr = formatHour(hour + 1);
            const slotValue = `${startStr} - ${endStr}`;
            
            const option = document.createElement('option');
            option.value = slotValue;
            option.textContent = slotValue;
            slotSelect.appendChild(option);
        }
    }

    function formatHour(h) {
        const ampm = h >= 12 ? 'PM' : 'AM';
        let hour12 = h % 12;
        if (hour12 === 0) hour12 = 12;
        return `${hour12}:00 ${ampm}`;
    }

    generateTimeSlots();

    // Helper functions for displaying inline/general errors
    function showError(message) {
        if (errorContainer) {
            errorContainer.textContent = message;
            errorContainer.classList.remove('hidden');
        } else {
            alert(message);
        }
    }

    function clearErrors() {
        if (errorContainer) {
            errorContainer.textContent = '';
            errorContainer.classList.add('hidden');
        }
        // Remove individual field red highlights
        document.querySelectorAll('.field-error-msg').forEach(el => el.remove());
        document.querySelectorAll('input, select').forEach(el => {
            el.classList.remove('border-red-500', 'border-error');
        });
    }

    function showFieldValidatorError(fieldId, errorMsg) {
        const field = document.getElementById(fieldId);
        if (field) {
            field.classList.add('border-red-500', 'border-error');
            const errorElement = document.createElement('p');
            errorElement.className = 'field-error-msg text-red-600 text-xs mt-1 font-medium';
            errorElement.textContent = errorMsg;
            field.insertAdjacentElement('afterend', errorElement);
        }
    }

    // 3. Form Submit with Validations & Fetch
    if (bookingForm) {
        bookingForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            clearErrors();

            const nameEl = document.getElementById('name');
            const phoneEl = document.getElementById('phone');
            const dateEl = document.getElementById('booking_date');
            const slotEl = document.getElementById('time_slot');

            let isValid = true;

            // Validations
            if (nameEl.value.trim().length < 2) {
                showFieldValidatorError('name', 'Name must be at least 2 characters.');
                isValid = false;
            }

            const phonePattern = /^01\d{9}$/;
            if (!phonePattern.test(phoneEl.value.trim())) {
                showFieldValidatorError('phone', 'Phone must be exactly 11 digits and start with 01.');
                isValid = false;
            }

            if (!dateEl.value) {
                showFieldValidatorError('booking_date', 'Please retrieve a valid date.');
                isValid = false;
            }

            if (!slotEl.value) {
                showFieldValidatorError('time_slot', 'Please select a slot.');
                isValid = false;
            }

            if (!isValid) {
                showError('Please check highlighted inputs above and correct any issues.');
                return;
            }

            // Client validated, prepare submission
            const submitBtn = bookingForm.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn ? submitBtn.textContent : 'Confirm Booking Request';
            
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.textContent = 'Submitting Booking...';
            }

            try {
                const formData = new FormData(bookingForm);
                const response = await fetch('book.php', {
                    method: 'POST',
                    body: formData
                });

                if (!response.ok) {
                    throw new Error('Network response not ok.');
                }

                const data = await response.json();

                if (data.success) {
                    // Hide form and show thank you
                    bookingForm.classList.add('hidden');
                    if (successContainer) {
                        successContainer.classList.remove('hidden');
                        successContainer.scrollIntoView({ behavior: 'smooth' });
                    }
                } else {
                    if (data.error === 'slot_taken') {
                        showFieldValidatorError('time_slot', 'This slot is already booked. Please choose another time.');
                        showError('The selected time slot is already taken. Please choose another slot or date.');
                    } else if (data.error === 'validation') {
                        showFieldValidatorError(data.field, data.message);
                        showError(data.message);
                    } else {
                        showError(data.message || 'Something went wrong, please try again.');
                    }
                }
            } catch (err) {
                console.error('Request failed', err);
                showError('Something went wrong communicating with the server. Please try again.');
            } finally {
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.textContent = originalBtnText;
                }
            }
        });
    }
});
