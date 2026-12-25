let selectedRating = 0;

let reviews = JSON.parse(
  localStorage.getItem("foodhub-reviews") || "[]"
);

document.querySelectorAll("[data-star]").forEach(button => {
  button.addEventListener("click", () => {
    selectedRating = Number(button.dataset.star);

    document.querySelectorAll("[data-star]").forEach(star => {
      star.classList.toggle(
        "selected",
        Number(star.dataset.star) <= selectedRating
      );
    });
  });
});

function showReviews() {
  const list = document.getElementById("reviewList");

  list.innerHTML = reviews.map(review => `
    <div class="review-card">
      <b>${escapeHTML(review.name)}</b>
      <p>${escapeHTML(review.food)}</p>
      <div class="stars">${"★".repeat(review.rating)}</div>
      <p>${escapeHTML(review.text)}</p>
    </div>
  `).join("");

  const average = reviews.length
    ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
    : 0;

  document.getElementById("averageRating").textContent =
    average.toFixed(1) + " ★";

  document.getElementById("totalReviews").textContent =
    reviews.length + " customer reviews";
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

document.getElementById("reviewForm")
  .addEventListener("submit", event => {
    event.preventDefault();

    if (selectedRating === 0) {
      alert("Please select a star rating!");
      return;
    }

    reviews.unshift({
      name: document.getElementById("reviewName").value,
      food: document.getElementById("reviewFood").value,
      rating: selectedRating,
      text: document.getElementById("reviewText").value
    });

    localStorage.setItem(
      "foodhub-reviews",
      JSON.stringify(reviews)
    );

    event.target.reset();
    selectedRating = 0;

    document.querySelectorAll("[data-star]")
      .forEach(star => star.classList.remove("selected"));

    showReviews();
    alert("Thank you for your review!");
  });

showReviews();