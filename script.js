// 1. Target layout elements
const targetImage = document.getElementById('target-image');
const scheduleContainer = document.getElementById('schedule-container');
const floatingTextElement = document.querySelector('.box-text-wrapper h3');
const boxSectionParent = document.querySelector('.box-section');

// 2. Image configuration paths (removed schedule-btn)
const viewImages = {
  'directory-btn': 'img/gmap1.png',
  'aboutus-btn': 'img/me.jpg'
};

// 3. HTML table string for the schedule
const scheduleHTML = `
  <main id="main">
    <table class="center-table">
      <caption>Walk-In schedule</caption>
      <tr>
        <th>Day</th>
        <th>Start</th>
        <th>Close</th>
      </tr>
      <tr>
        <td>Sunday</td>
        <td>10:00</td>
        <td>3:00</td>
      </tr>
      <tr>
        <td>Monday</td>
        <td>10:00</td>
        <td>1:00</td>
      </tr>
      <tr>
        <td>Tuesday</td>
        <td>10:00</td>
        <td>1:00</td>
      </tr>
      <tr>
        <td>Wednesday</td>
        <td>--:--</td>
        <td>--:--</td>
      </tr>
      <tr>
        <td>Thursday</td>
        <td>10:00</td>
        <td>3:00</td>
      </tr>
      <tr>
        <td>Friday</td>
        <td>10:00</td>
        <td>3:00</td>
      </tr>
      <tr>
        <td>Saturday</td>
        <td>10:00</td>
        <td>3:00</td>
      </tr>
    </table>
  </main>
`;

// 4. Dynamic text configurations
const viewTexts = {
  'directory-btn': 'Just north of the mall,<br> across the ravine.<br>Bouquet / Espuella',
  'schedule-btn': 'Walk-In<br>Schedule',
  'aboutus-btn': 'Greetings! My name is Clint. I opened XO Haircuts in 2015. After many years of success cutting peoples hair.'
};

// 5. Attach click listeners
const navButtons = document.querySelectorAll('#directory-btn a, #schedule-btn a, #aboutus-btn a');

navButtons.forEach(link => {
  link.addEventListener('click', function(event) {
    event.preventDefault();

    const parentId = this.parentElement.id;
    const newTextLayout = viewTexts[parentId];

    // Toggle between the HTML table and the image
    if (parentId === 'schedule-btn') {
      if (targetImage) targetImage.style.display = 'none';
      if (scheduleContainer) {
        scheduleContainer.innerHTML = scheduleHTML;
        scheduleContainer.style.display = 'block';
      }
    } else {
      if (scheduleContainer) scheduleContainer.style.display = 'none';
      if (targetImage && viewImages[parentId]) {
        targetImage.style.display = 'block';
        targetImage.src = viewImages[parentId];
        targetImage.alt = this.textContent + ' View';
      }
    }

    // Update floating text
    if (newTextLayout && floatingTextElement) {
      floatingTextElement.innerHTML = newTextLayout;
    }

    // Apply layout class
    if (boxSectionParent) {
      boxSectionParent.classList.add('directory-layout-active');
    }
  });
});

