const button = document.getElementById('checkout-button');
const statusText = document.getElementById('status');

button.addEventListener('click', async () => {
  statusText.textContent = 'Redirecting to checkout...';

  try {
    const response = await fetch('/.netlify/functions/create-checkout', {
      method: 'POST'
    });

    const data = await response.json();

    if (!response.ok || !data.url) {
      throw new Error(data.error || 'Unable to start checkout.');
    }

    window.location.href = data.url;
  } catch (error) {
    statusText.textContent = error.message;
  }
});