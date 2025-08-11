const submitBtn = document.getElementById('submitSuggestion');
const suggestionBox = document.getElementById('suggestionBox');

submitBtn.addEventListener('click', async () => {
  const suggestionText = suggestionBox.value.trim();
  if (!suggestionText) {
    alert('Please write your suggestion before submitting.');
    return;
  }

  try {
    const response = await fetch('http://localhost:5000/api/suggestions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ text: suggestionText })
    });

    if (response.ok) {
      alert('Thank you for your suggestion!');
      suggestionBox.value = '';
    } else {
      alert('Failed to submit suggestion. Please try again later.');
    }
  } catch (error) {
    alert('Error submitting suggestion. Please check your connection and try again.');
    console.error(error);
  }
});
