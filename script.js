// High-resolution people and nature background images from Unsplash
const naturePeopleImages = [
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1080&q=80",
    "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1080&q=80",
    "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1080&q=80",
    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1080&q=80",
    "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1080&q=80",
    "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?auto=format&fit=crop&w=1080&q=80",
    "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=1080&q=80"
];

// Fallback motivational quotes if API is offline
const fallbackQuotes = [
    "In the garden of your mind, every thought is a seed. Water them with kindness, and watch your possibilities bloom.",
    "Small progress is still progress. Be proud of how far you've come.",
    "Your energy is contagious. Spread kindness and shine bright today!",
    "Believe in yourself. You’ve handled tough days before, you can do it again.",
    "Great things never come from comfort zones. Make today count!",
    "Wherever you go, no matter what the weather, always bring your own sunshine.",
    "Happiness is not by chance, but by choice."
];

let currentQuote = "";

async function fetchQuote() {
    try {
        const response = await fetch('https://api.quotable.io/random?tags=inspirational|motivational');
        if (!response.ok) throw new Error('Network error');
        const data = await response.json();
        return data.content;
    } catch (err) {
        // Use local random quote if API fails
        return fallbackQuotes[Math.floor(Math.random() * fallbackQuotes.length)];
    }
}

async function generateVibes() {
    const mainBtn = document.querySelector('.btn-main');
    mainBtn.innerText = "Finding Magic...";
    mainBtn.disabled = true;

    const quoteText = await fetchQuote();
    currentQuote = quoteText;

    const randomImg = naturePeopleImages[Math.floor(Math.random() * naturePeopleImages.length)];

    document.getElementById('quoteText').innerText = `"${quoteText}"`;
    document.getElementById('cardBg').style.backgroundImage = `url('${randomImg}')`;
    
    // Set WhatsApp link
    const waText = encodeURIComponent(`"${quoteText}" - Sent with Good Vibes ✨`);
    document.getElementById('waShare').href = `https://api.whatsapp.com/send?text=${waText}`;

    // Reveal card & reset button
    const card = document.getElementById('vibeCard');
    card.style.display = 'block';
    
    // Trigger animation frame
    card.style.animation = 'none';
    card.offsetHeight;
    card.style.animation = null;

    mainBtn.innerText = "Get Positive Vibes";
    mainBtn.disabled = false;
}

function downloadStoryImage() {
    const element = document.getElementById('cardBg');
    const downloadBtn = document.querySelector('.download');
    
    downloadBtn.innerText = "Preparing Story...";
    downloadBtn.disabled = true;

    html2canvas(element, {
        useCORS: true,
        scale: 3, 
        logging: false
    }).then(canvas => {
        const link = document.createElement('a');
        link.download = `good-vibes-story-${Date.now()}.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();

        downloadBtn.innerText = "📥 Download for IG Story";
        downloadBtn.disabled = false;
    }).catch(err => {
        console.error("Download failed:", err);
        alert("Failed to download image due to network restrictions. Try generating a new one!");
        downloadBtn.innerText = "📥 Download for IG Story";
        downloadBtn.disabled = false;
    });
}