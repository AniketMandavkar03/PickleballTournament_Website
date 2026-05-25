// Hero Background Image Slider

const hero = document.querySelector(".hero");

const images = [
  "https://media.istockphoto.com/id/2197474761/photo/hispanic-friends-playing-pickleball.jpg?s=612x612&w=0&k=20&c=GEBms8nbUK21vdzHeClAprodUSVLCvpFFUMAs6255JE=",

  "https://media.istockphoto.com/id/2157521451/photo/pickleball.jpg?s=612x612&w=0&k=20&c=kwvf-rLULXpMkdZWRQko9ByXVANh2JoyDGR67342okI=",

  "https://platinum-playgrounds-v1768864887.websitepro-cdn.com/wp-content/uploads/2024/08/Pickleball-Dusk-Logo-1200x580.jpg",

  "https://www.optionstheedge.com/sites/default/files/field/featured-image/2025/pickedepot_moodshot_5.jpg",

  "https://static01.nyt.com/images/2024/11/14/multimedia/06PICKLEBALL-CHAMPIONSHIP-01-vblc/06PICKLEBALL-CHAMPIONSHIP-01-vblc-videoSixteenByNineJumbo1600.jpg"
];

let current = 0;  

// First Image
hero.style.backgroundImage = `url(${images[current]})`;

// Change Image Every 5 Seconds
setInterval(() => {

  current++;

  if(current >= images.length){
    current = 0;
  }

  hero.style.backgroundImage = `url(${images[current]})`;

}, 3000);


// Linking the form to google script for data storage and dummy payment modal

const payBtn = document.getElementById("payBtn");
const paymentModal = document.getElementById("paymentModal");
const successPayment = document.getElementById("successPayment");

const form = document.getElementById("registrationForm");

payBtn.addEventListener("click", () => {

  // Get input values from user
  const fullName = form.fullName.value.trim();
  const contact = form.contact.value.trim();
  const email = form.email.value.trim();


  const namePattern = /^[A-Za-z ]{3,}$/;
  const mobilePattern = /^[0-9]{10}$/;
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Name validation
  if (!namePattern.test(fullName)) {
    alert("Please enter a valid name");
    return;
  }

  // Mobile validation
  if (!mobilePattern.test(contact)) {
    alert("Please enter a valid 10 digit mobile number");
    return;
  }

  // Email validation
  if (!emailPattern.test(email)) {
    alert("Please enter a valid email address");
    return;
  }

  // .....................................

  if(form.checkValidity()){
    paymentModal.style.display = "flex";
  } else {
    form.reportValidity();
  }

});

successPayment.addEventListener("click", async () => {

  const formData = new FormData(form);

  const data = {
    fullName: formData.get("fullName"),
    age: formData.get("age"),
    contact: formData.get("contact"),
    email: formData.get("email"),
    team: formData.get("team"),
    skill: formData.get("skill"),
    category: formData.get("category"),
    paymentStatus: "Successful"
  };

  console.log("Sending Data:", data);

  try {

    const response = await fetch(
      "https://script.google.com/macros/s/AKfycbwtQZ4e6I9K6NY5OPh4Y4igtK0mgOjthsVbBiENn8X6iK1f4_SWli1ae0LExQjEWQOlUQ/exec",
      {
        method: "POST",

        mode: "no-cors",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify(data)
      }
    );

    const result = await response.text();

    console.log("Server Response:", result);

    alert("Payment successful! Registration completed.");

    form.reset();

    window.location.href = "success.html";

    

  } catch(error) {

    console.error("Error:", error);

    alert("Something went wrong. Check console.");
  }

});




