
let dateSelections = {
    type: '',
    location: '',
    contact: ''
};


function nextStep(current, next) {
    document.getElementById(`step-${current}`).classList.remove('active');
    document.getElementById(`step-${next}`).classList.add('active');
}


function acceptProposal() {
    nextStep(2, 3);
   
    setTimeout(() => {
        nextStep(3, 4);
    }, 2500);
}


function flyAway() {
    const noBtn = document.getElementById('no-btn');
    const container = document.getElementById('choice-box');
    
   
    const maxWidth = container.clientWidth - noBtn.clientWidth;
    const maxHeight = 150;

    const randomX = Math.floor(Math.random() * maxWidth);
    const randomY = Math.floor(Math.random() * maxHeight) - 50;

    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';
}


function selectDateType(type, icon) {
    dateSelections.type = `${icon} ${type}`;
    nextStep(4, 5);
}


function selectLocation(loc, icon) {
    dateSelections.location = `${icon} ${loc}`;
    nextStep(5, 6);
}


function submitContact() {
    const inputVal = document.getElementById('contact-input').value.trim();
    if(inputVal === "") {
        alert("Please drop a contact so I can reach you! 😉");
        return;
    }
    dateSelections.contact = inputVal;
    
  
    document.getElementById('summary-date').innerText = dateSelections.type;
    document.getElementById('summary-loc').innerText = dateSelections.location;
    document.getElementById('summary-contact').innerText = dateSelections.contact;
    
    nextStep(6, 7);
}


function resetForm() {
    dateSelections = { type: '', location: '', contact: '' };
    document.getElementById('contact-input').value = '';
    
  
    const noBtn = document.getElementById('no-btn');
    noBtn.style.position = 'absolute';
    noBtn.style.left = 'unset';
    noBtn.style.right = '60px';
    noBtn.style.top = 'unset';

  
    for(let i = 1; i <= 7; i++) {
        document.getElementById(`step-${i}`).classList.remove('active');
    }
    document.getElementById('step-1').classList.add('active');
}
