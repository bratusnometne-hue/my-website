document.addEventListener('DOMContentLoaded', () => {
    const greetBtn = document.getElementById('greetBtn');
    const greeting = document.getElementById('greeting');

    const messages = [
        '🎉 Hello there! Have a great day!',
        '✨ You\'re awesome!',
        '🚀 To the moon!',
        '🌟 Stay curious, keep building!',
        '💡 Great things ahead!',
    ];

    greetBtn.addEventListener('click', () => {
        const randomMessage = messages[Math.floor(Math.random() * messages.length)];
        greeting.textContent = randomMessage;
        greeting.classList.remove('hidden');
    });
});
