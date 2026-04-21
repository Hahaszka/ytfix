let isClicking = false;

const checkAndClick = () => {
    if (isClicking) return false;

    const dialogs = document.querySelectorAll('yt-confirm-dialog-renderer, tp-yt-paper-dialog');
    
    for (const dialog of dialogs) {
        const isHidden = dialog.style.display === 'none' || dialog.getAttribute('aria-hidden') === 'true';
        const content = dialog.textContent || "";
        
        if (!isHidden && content.includes("Film został wstrzymany")) {
            const buttons = dialog.querySelectorAll('button, tp-yt-paper-button, yt-button-renderer, .yt-spec-button-shape-next');
            
            for (const btn of buttons) {
                const btnText = (btn.textContent || "").trim().toLowerCase();
                if (btnText === "tak" || btnText === "yes") {
                    isClicking = true;
                    console.log("ytfix: Background continuation request detected. Clicking 'Yes' and resuming video...");
                    
                    btn.click();
                    
                    const videoTags = document.querySelectorAll('video');
                    videoTags.forEach(video => {
                        if (video.paused) {
                            video.play().catch(e => console.log("ytfix: Error resuming video:", e));
                        }
                    });
                    
                    setTimeout(() => { isClicking = false; }, 2000);
                    return true;
                }
            }
        }
    }
    return false;
};

const observer = new MutationObserver(checkAndClick);
observer.observe(document.body, { childList: true, subtree: true });

setInterval(checkAndClick, 3000);

setInterval(() => {
    try {
        document.body.dispatchEvent(new MouseEvent('mousemove', { bubbles: true, cancelable: true }));
        window.dispatchEvent(new KeyboardEvent('keyup', { key: 'Shift', bubbles: true, cancelable: true }));
    } catch (e) {
        console.error("ytfix: Activity simulation error:", e);
    }
}, 5 * 60 * 1000);

document.addEventListener('pause', (event) => {
    if (event.target && event.target.tagName === 'VIDEO') {
        let attempts = 0;
        const quickInterval = setInterval(() => {
            attempts++;
            if (checkAndClick() || attempts > 20) {
                clearInterval(quickInterval);
            }
        }, 250);
    }
}, true);

console.log("ytfix: content.js loaded - background anti-sleep enabled...");
