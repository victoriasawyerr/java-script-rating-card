const card1 = document.querySelector(".card1");
const card2 = document.querySelector(".card2");
card2.style.display = "none";
const submitButton = document.querySelector(".submit-button");
const ratingText = document.querySelector("#selectedRating");
submitButton.addEventListener("click", function () {
	const selectedRating = document.querySelector('input[name="rating"]:checked');
  if (selectedRating === null) {
    return;
}
  ratingText.textContent = "You selected " + selectedRating.value + " out of 5";
	card1.style.display = "none";
	card2.style.display = "block";
});
