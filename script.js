
document.addEventListener('DOMContentLoaded', () => {
    
     helloBtn = document.getElementById('helloBtn');
    
    if (helloBtn) {
        helloBtn.addEventListener('click', () => {
            alert("Hello there! 👋 Thanks for checking out my portfolio. Keep building magic! 🪄");
        });
    }
    
    console.log("Welcome to Lex's portfolio! Code successfully.");
});
