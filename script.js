document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const name = this.name.value.trim();
    const email = this.email.value.trim();
    const mobile = this.mobile.value.trim();
    const youAre = this['you-are'].value;
    const comment = this.comment.value.trim();

    if (!name) return alert('Please enter your name.');
    if (!email.includes("@") || !email.includes(".")) 
        return alert('Please enter a valid email.');
    if (!mobile) return alert('Please enter your mobile number.');
    if (!youAre) return alert('Please select who you are.');
    if (!co7mment) return alert('Please enter your comment.');

    const formData = { name, email, mobile, youAre, comment };

    let submissions = JSON.parse(localStorage.getItem('contactSubmissions')) || [];
    submissions.push(formData);
    localStorage.setItem('contactSubmissions', JSON.stringify(submissions));

    alert('Thank you! Your submission is saved locally.');
    this.reset();
});
