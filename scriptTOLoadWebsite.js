// Function to hide the loading overlay
function hideLoadingOverlay() {
  let overlay = document.querySelector('.spinner');
  overlay.style.display = 'none';
}

// Event listener for when the page has finished loading
window.addEventListener('load', function () {
  // Hide the loading overlay
  hideLoadingOverlay();
});

