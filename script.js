const form = document.querySelector(".frm");
const reviewsContainer = document.getElementById("reviewsContainer");
const toast = document.getElementById("toast");

document.addEventListener("DOMContentLoaded", loadReviews);

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const username = document.getElementById("username").value.trim();
  const rating = document.getElementById("drop").value;
  const comment = document.getElementById("comments").value.trim();

  if (!username || !rating || !comment) {
    alert("Please fill all fields!");
    return;
  }

  const review = {
    username,
    rating,
    comment,
    time: new Date().toLocaleString(),
  };

  saveReview(review);
  addReviewToUI(review);
  showToast();
  form.reset();
});

function saveReview(review) {
  let reviews = JSON.parse(localStorage.getItem("reviews")) || [];
  reviews.push(review);
  localStorage.setItem("reviews", JSON.stringify(reviews));
}

function addReviewToUI(r) {
  const div = document.createElement("div");
  div.classList.add("review-box");

  div.innerHTML = `
      <div class="review-title">${r.username}</div>
      <div class="rating">Rating: ${r.rating}</div>
      <p>${r.comment}</p>
      <div class="review-time">${r.time}</div>
      <button class="delete-btn">Delete</button>
  `;


  div.querySelector(".delete-btn").addEventListener("click", () => {
    div.remove();
    removeReview(r.time);
  });

  reviewsContainer.appendChild(div);
}

function showToast() {
  toast.style.opacity = 1;
  setTimeout(() => {
    toast.style.opacity = 0;
  }, 1500);
}

function removeReview(time) {
  let reviews = JSON.parse(localStorage.getItem("reviews")) || [];
  reviews = reviews.filter((rev) => rev.time !== time);
  localStorage.setItem("reviews", JSON.stringify(reviews));
}

function loadReviews() {
  let reviews = JSON.parse(localStorage.getItem("reviews")) || [];
  reviews.forEach(addReviewToUI);
}
