// Tamil Nadu Ticket Booking System JavaScript

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('ticketForm');
    const resultsSection = document.getElementById('results');
    const paymentSection = document.getElementById('payment');
    const confirmationSection = document.getElementById('confirmation');
    const busList = document.getElementById('busList');
    const bookingSummary = document.getElementById('bookingSummary');
    const confirmationDetails = document.getElementById('confirmationDetails');
    const paymentForm = document.getElementById('paymentForm');
    const backToResultsBtn = document.getElementById('backToResults');
    const newBookingBtn = document.getElementById('newBooking');

    let selectedBus = null;
    let bookingData = null;

    form.addEventListener('submit', function(e) {
        e.preventDefault();

        // Get form values
        const from = document.getElementById('from').value;
        const to = document.getElementById('to').value;
        const date = document.getElementById('date').value;
        const passengers = document.getElementById('passengers').value;
        const busClass = document.getElementById('class').value;

        if (from === to) {
            alert('Origin and destination cannot be the same!');
            return;
        }

        // Store booking data
        bookingData = { from, to, date, passengers, busClass };

        // Mock bus data
        const buses = [
            {
                name: 'TNSTC Ultra Deluxe',
                departure: '08:00 AM',
                arrival: '02:00 PM',
                duration: '6h 0m',
                price: '₹450',
                seats: 'Available'
            },
            {
                name: 'SETC Volvo AC',
                departure: '10:30 AM',
                arrival: '04:30 PM',
                duration: '6h 0m',
                price: '₹750',
                seats: 'Available'
            },
            {
                name: 'TNSTC Ordinary',
                departure: '12:00 PM',
                arrival: '06:00 PM',
                duration: '6h 0m',
                price: '₹250',
                seats: 'Available'
            },
            {
                name: 'SETC AC Sleeper',
                departure: '02:00 PM',
                arrival: '08:00 PM',
                duration: '6h 0m',
                price: '₹650',
                seats: 'Limited'
            }
        ];

        // Display results
        displayBuses(buses);
        hideAllSections();
        resultsSection.style.display = 'block';
        resultsSection.scrollIntoView({ behavior: 'smooth' });
    });

    function displayBuses(buses) {
        busList.innerHTML = '';
        buses.forEach(bus => {
            const busCard = document.createElement('div');
            busCard.className = 'bus-card';
            busCard.innerHTML = `
                <h3>${bus.name}</h3>
                <p><strong>Departure:</strong> ${bus.departure}</p>
                <p><strong>Arrival:</strong> ${bus.arrival}</p>
                <p><strong>Duration:</strong> ${bus.duration}</p>
                <p class="price"><strong>Price:</strong> ${bus.price} per person</p>
                <p><strong>Seats:</strong> ${bus.seats}</p>
                <button class="book-btn">Book Now</button>
            `;

            busCard.querySelector('.book-btn').addEventListener('click', function() {
                selectedBus = bus;
                showPaymentPage();
            });

            busList.appendChild(busCard);
        });
    }

    function showPaymentPage() {
        // Display booking summary
        const totalPrice = parseInt(selectedBus.price.slice(1)) * bookingData.passengers;
        bookingSummary.innerHTML = `
            <h3>Booking Summary</h3>
            <p><strong>Route:</strong> ${bookingData.from.charAt(0).toUpperCase() + bookingData.from.slice(1)} to ${bookingData.to.charAt(0).toUpperCase() + bookingData.to.slice(1)}</p>
            <p><strong>Date:</strong> ${new Date(bookingData.date).toLocaleDateString()}</p>
            <p><strong>Bus:</strong> ${selectedBus.name}</p>
            <p><strong>Passengers:</strong> ${bookingData.passengers}</p>
            <p><strong>Total Amount:</strong> ₹${totalPrice}</p>
        `;

        hideAllSections();
        paymentSection.style.display = 'block';
        paymentSection.scrollIntoView({ behavior: 'smooth' });
    }

    paymentForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Get payment details
        const cardNumber = document.getElementById('cardNumber').value;
        const expiryDate = document.getElementById('expiryDate').value;
        const cvv = document.getElementById('cvv').value;
        const cardName = document.getElementById('cardName').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;

        // Show processing message
        const submitBtn = paymentForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Processing Payment...';
        submitBtn.disabled = true;

        // Mock payment processing delay
        setTimeout(() => {
            showConfirmation(email, phone);
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }, 2000);
    });

    async function showConfirmation(email, phone) {
        const totalPrice = parseInt(selectedBus.price.slice(1)) * bookingData.passengers;
        const bookingId = 'TNSTC' + Date.now();

        confirmationDetails.innerHTML = `
            <h3>Booking Details</h3>
            <p><strong>Booking ID:</strong> ${bookingId}</p>
            <p><strong>Route:</strong> ${bookingData.from.charAt(0).toUpperCase() + bookingData.from.slice(1)} to ${bookingData.to.charAt(0).toUpperCase() + bookingData.to.slice(1)}</p>
            <p><strong>Date:</strong> ${new Date(bookingData.date).toLocaleDateString()}</p>
            <p><strong>Bus:</strong> ${selectedBus.name}</p>
            <p><strong>Departure:</strong> ${selectedBus.departure}</p>
            <p><strong>Passengers:</strong> ${bookingData.passengers}</p>
            <p><strong>Total Paid:</strong> ₹${totalPrice}</p>
        `;

        // Send Email
        const emailSent = await sendEmail(email, bookingId, totalPrice);

        // Send SMS
        const smsSent = await sendSMS(phone, bookingId, totalPrice);

        // Update confirmation messages
        document.getElementById('smsMessage').textContent =
            smsSent ? `SMS sent successfully to ${phone}. Booking ID: ${bookingId}` : `SMS failed to send. Please save booking ID: ${bookingId}`;

        document.getElementById('emailMessage').textContent =
            emailSent ? `Email sent successfully to ${email}. Check your inbox for e-ticket.` : `Email failed to send. Please save booking ID: ${bookingId}`;

        hideAllSections();
        confirmationSection.style.display = 'block';
        confirmationSection.scrollIntoView({ behavior: 'smooth' });
    }

    async function sendEmail(email, bookingId, totalPrice) {
        try {
            const emailData = {
                to: email,
                subject: `TNSTC Booking Confirmation - ${bookingId}`,
                html: `
                    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                        <h2 style="color: #FF9933;">Tamil Nadu State Transport Corporation</h2>
                        <h3>Booking Confirmation</h3>
                        <p><strong>Booking ID:</strong> ${bookingId}</p>
                        <p><strong>Route:</strong> ${bookingData.from.charAt(0).toUpperCase() + bookingData.from.slice(1)} to ${bookingData.to.charAt(0).toUpperCase() + bookingData.to.slice(1)}</p>
                        <p><strong>Date:</strong> ${new Date(bookingData.date).toLocaleDateString()}</p>
                        <p><strong>Bus:</strong> ${selectedBus.name}</p>
                        <p><strong>Departure:</strong> ${selectedBus.departure}</p>
                        <p><strong>Passengers:</strong> ${bookingData.passengers}</p>
                        <p><strong>Total Paid:</strong> ₹${totalPrice}</p>
                        <br>
                        <p>Safe travels! Show this email or booking ID at the bus station.</p>
                        <p>For any queries, contact TNSTC helpline.</p>
                    </div>
                `
            };

            const response = await fetch('/send-email', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(emailData)
            });

            const result = await response.json();
            return result.success;
        } catch (error) {
            console.error('Email sending failed:', error);
            return false;
        }
    }

    async function sendSMS(phone, bookingId, totalPrice) {
        try {
            const smsData = {
                to: phone,
                message: `TNSTC Booking Confirmed! ID: ${bookingId}, Amount: ₹${totalPrice}, Route: ${bookingData.from.toUpperCase()}-${bookingData.to.toUpperCase()}, Date: ${new Date(bookingData.date).toLocaleDateString()}. Safe travels!`
            };

            const response = await fetch('/send-sms', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(smsData)
            });

            const result = await response.json();
            return result.success;
        } catch (error) {
            console.error('SMS sending failed:', error);
            return false;
        }
    }

    backToResultsBtn.addEventListener('click', function() {
        hideAllSections();
        resultsSection.style.display = 'block';
        resultsSection.scrollIntoView({ behavior: 'smooth' });
    });

    newBookingBtn.addEventListener('click', function() {
        hideAllSections();
        document.querySelector('.booking-form').scrollIntoView({ behavior: 'smooth' });
        // Reset forms
        form.reset();
        paymentForm.reset();
    });

    function hideAllSections() {
        resultsSection.style.display = 'none';
        paymentSection.style.display = 'none';
        confirmationSection.style.display = 'none';
    }

    // Set minimum date to today
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('date').setAttribute('min', today);
});