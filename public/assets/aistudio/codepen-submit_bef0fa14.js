async function init() {
  try {
    const result = await chrome.storage.session.get('codePenData');

    if (result.codePenData) {
      const dataInput = document.getElementById('codepen-data');
      const form = document.getElementById('codepen-form');

      console.log('result.codePenData', result.codePenData);

      dataInput.value = JSON.stringify(result.codePenData);

      await chrome.storage.session.remove('codePenData');

      form.submit();
    } else {
      document.querySelector('.container').innerHTML = `
        <p style="color: #e74c3c;">Error: No data found to submit to CodePen.</p>
        <p style="font-size: 0.9em; color: #666; margin-top: 1rem;">This window will close in 3 seconds...</p>
      `;

      setTimeout(() => {
        window.close();
      }, 3000);
    }
  } catch (error) {
    console.error('Error submitting to CodePen:', error);
    document.querySelector('.container').innerHTML = `
      <p style="color: #e74c3c;">Error submitting to CodePen</p>
      <p style="font-size: 0.9em; color: #666; margin-top: 0.5rem;">${error}</p>
    `;
  }
}

init();
