// PARAGRAPH ROTATION CODE
document.addEventListener('DOMContentLoaded', function() {
    fetch('list.json')
      .then(response => response.json())
      .then(data => initializeRotation(Object.values(data)))  // Extract the values from the JSON object
      .catch(error => console.error('Error loading the JSON', error));
  });
  
function initializeRotation(versions) {
    const container = document.getElementById('text-container');
    versions.forEach((version, index) => {
      const div = document.createElement('div');
      div.innerHTML = highlightQuotes(version);  // Process text to highlight quotes
      div.classList.add('version');
      if (index === 0) div.classList.add('visible');
      container.appendChild(div);
    });
  
    let currentVersionIndex = 0;
    let versionElements = document.querySelectorAll(".version");

  
    function rotateVersion() {
        let currentVersion = versionElements[currentVersionIndex];
        currentVersion.classList.remove('visible');
    
        currentVersionIndex = (currentVersionIndex + 1) % versionElements.length;
        let nextVersion = versionElements[currentVersionIndex];
        nextVersion.classList.add('visible');
    }
  
    setInterval(rotateVersion, 15000);
  }
  
  function highlightQuotes(text) {
    return text.replace(/'([^']*)'/g, "<span class='highlight'>$1</span>");
  }
