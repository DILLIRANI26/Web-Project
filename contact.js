const form = document.getElementById("contactForm");
const thankyou = document.getElementById("thankyouMsg");
form.addEventListener("submit", function(e){
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();
    if(!name || !email || !subject || !message){
        alert("Please fill all fields!");
        return;
    }

    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if(!email.match(emailPattern)){
        alert("Please enter a valid email!");
        return;
    }

    const feedbacks = JSON.parse(localStorage.getItem("feedbacks")) || [];
    feedbacks.push({ name, email, subject, message, date: new Date().toISOString() });
    localStorage.setItem("feedbacks", JSON.stringify(feedbacks));

    thankyou.innerText = "Thank you for your feedback!";
    thankyou.style.display = "block";

    setTimeout(() => {
        thankyou.style.display = "none";
    }, 3000);
    
    form.reset();
});