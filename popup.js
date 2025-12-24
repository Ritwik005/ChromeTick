document.getElementById("start").addEventListener("click", () => {
  const minutes = Number(document.getElementById("minutes").value);

  if (!minutes || minutes <= 0) {
    alert("Enter a valid number of minutes.");
    return;
  }

  chrome.alarms.clearAll(() => {
    chrome.alarms.create("closeChrome", {
      delayInMinutes: minutes
    });
  });

  window.close();
});