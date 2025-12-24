chrome.alarms.onAlarm.addListener(() => {
  chrome.windows.getAll({}, (windows) => {
    for (const win of windows) {
      chrome.windows.remove(win.id);
    }
  });
});