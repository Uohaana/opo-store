const moodToggle = document.querySelector('.theme-toggle-div');
const bodyMood = document.body; // Directly selects the <body> tag

if (moodToggle) {
  moodToggle.addEventListener('click', () => {
    bodyMood.classList.toggle('darkmode');
  });
}
