document.getElementById('admissionForm').addEventListener('submit', function(event) {
    event.preventDefault();

    const contact = document.getElementById('contact').value;
    if (contact.length !== 10) {
        alert('Contact number must be exactly 10 digits.');
        return;
    }


    const formData = {
        fullName: document.getElementById('fullName').value,
        email: document.getElementById('email').value,
        contact: contact,
        gender: document.querySelector('input[name="gender"]:checked').value,
        course: document.getElementById('course').value,
        address: document.getElementById('address').value,
        photo: document.getElementById('photo').files[0] ? document.getElementById('photo').files[0].name : 'No file uploaded'
    };

    
    let submissions = JSON.parse(localStorage.getItem('admissions')) || [];
    submissions.push(formData);
    localStorage.setItem('admissions', JSON.stringify(submissions));

    alert('Form submitted successfully!');
   
    this.reset();
});