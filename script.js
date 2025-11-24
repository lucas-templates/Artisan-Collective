// Artisan Story Videos Functionality
function playStory(button) {
    const videoContainer = button.closest('.story-video-container');
    const video = videoContainer.querySelector('.story-video');
    const playBtn = videoContainer.querySelector('.play-btn');
    
    // Since we don't have actual video files, we'll simulate the play functionality
    // In a real implementation, you would uncomment the video.play() line
    
    if (video.paused) {
        // video.play();
        playBtn.classList.add('playing');
        playBtn.innerHTML = '<i class="bi bi-pause-fill"></i>';
        
        // Simulate video playing (in real implementation, this would be handled by video events)
        setTimeout(() => {
            // When video ends, reset the button
            // video.addEventListener('ended', () => {
            //     playBtn.classList.remove('playing');
            //     playBtn.innerHTML = '<i class="bi bi-play-fill"></i>';
            // });
        }, 100);
        
        // For demo purposes, show an alert
        console.log('Playing artisan story video...');
    } else {
        // video.pause();
        playBtn.classList.remove('playing');
        playBtn.innerHTML = '<i class="bi bi-play-fill"></i>';
    }
}

// Product Customization Tools
let currentColor = 'clay';
let currentSize = 'medium';
let currentMaterial = 'clay';
let personalization = '';

function changeColor(button) {
    // Remove active class from all color buttons
    document.querySelectorAll('.color-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Add active class to clicked button
    button.classList.add('active');
    
    // Get the color value
    currentColor = button.getAttribute('data-color');
    
    // Update preview item color
    const previewItem = document.getElementById('preview-item');
    const colorMap = {
        'clay': '#8D6E63',
        'indigo': '#303F9F',
        'brown': '#4E342E',
        'linen': '#F5E9DA'
    };
    
    previewItem.style.color = colorMap[currentColor] || colorMap['clay'];
    
    console.log('Color changed to:', currentColor);
}

function changeSize(size) {
    currentSize = size;
    const previewItem = document.getElementById('preview-item');
    
    // Remove all size classes
    previewItem.classList.remove('preview-small', 'preview-medium', 'preview-large');
    
    // Add the new size class
    previewItem.classList.add(`preview-${size}`);
    
    console.log('Size changed to:', size);
}

function updatePersonalization(value) {
    personalization = value;
    const previewItem = document.getElementById('preview-item');
    previewItem.setAttribute('data-personalization', value);
    
    console.log('Personalization updated:', value);
}

// Update material selection
document.addEventListener('DOMContentLoaded', function() {
    const materialRadios = document.querySelectorAll('input[name="material"]');
    
    materialRadios.forEach(radio => {
        radio.addEventListener('change', function() {
            currentMaterial = this.value;
            const previewItem = document.getElementById('preview-item');
            
            // Change icon based on material
            const iconMap = {
                'clay': 'bi-cup',
                'wood': 'bi-box',
                'textile': 'bi-scissors'
            };
            
            const currentIcon = previewItem.querySelector('i');
            if (currentIcon) {
                currentIcon.className = `bi ${iconMap[currentMaterial] || 'bi-cup'}`;
            }
            
            console.log('Material changed to:', currentMaterial);
        });
    });
});

function saveCustomization() {
    const customization = {
        material: currentMaterial,
        color: currentColor,
        size: currentSize,
        personalization: personalization
    };
    
    // In a real implementation, this would send data to a server
    console.log('Saving customization:', customization);
    
    // Show success message
    alert(`Customization saved!\n\nMaterial: ${currentMaterial}\nColor: ${currentColor}\nSize: ${currentSize}\nPersonalization: ${personalization || 'None'}`);
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add scroll effect to navbar
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.boxShadow = '0 2px 10px rgba(78, 52, 46, 0.1)';
    } else {
        header.style.boxShadow = 'none';
    }
});

