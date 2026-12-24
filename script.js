// 1. Target your layout elements
const targetImage = document.getElementById('target-image');
const floatingTextElement = document.querySelector('aside h3');
const asideParent = document.querySelector('aside');

// 2. Set up image configuration paths
const viewImages = {
  'directory-btn': 'img/gmap1.png',
  'schedule-btn': 'img/schedule2.png',
  'aboutus-btn': 'img/me.jpg'
};

// 3. Set up dynamic wording configurations
const viewTexts = {
  'directory-btn': 'Just north of the mall,<br> across the ravine.<br>Bouquet / Espuella',
  'schedule-btn': 'Walk-In<br>Schedule',
  'aboutus-btn': 'Greeting! My name is Clint. <br>I opened XO Haircuts in<br> 2015. After many years of<br> success cutting peoples hair.'
};

// 4. Select your three navigation item link tags
const navButtons = document.querySelectorAll('#directory-btn a, #schedule-btn a, #aboutus-btn a');

navButtons.forEach(link => {
  link.addEventListener('click', function(event) {
    // Intercept standard page change actions
    event.preventDefault(); 
    
    // Extract parent list item block context
    const parentId = this.parentElement.id;
    const newImagePath = viewImages[parentId];
    const newTextLayout = viewTexts[parentId];
    
    // Swap the main graphic asset
    if (newImagePath && targetImage) {
      targetImage.src = newImagePath;
      targetImage.alt = this.textContent + ' View';
    }
    
    // Update heading label string content
    if (newTextLayout && floatingTextElement) {
      floatingTextElement.innerHTML = newTextLayout;
    }
    
    // Trigger active layout styling on <aside>
    if (asideParent) {
      asideParent.classList.add('directory-layout-active');
    }
  });
});
