const scrollProgress = document.getElementById("progress");
const progressValue = document.getElementById("progress-value");

scrollProgress.addEventListener("click", () => {
    document.documentElement.scrollTop = 0;
});

const calcScrollValue = () => {
    let pos = document.documentElement.scrollTop;
    let calcHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    let scrollvalue = Math.round((pos * 100) / calcHeight);

    if (pos > 100) {
        scrollProgress.style.display = "grid";
    } else {
        scrollProgress.style.display = "none";
    }

    scrollProgress.style.background = `conic-gradient(#4facfe ${scrollvalue}%, #d7d7d7 ${scrollvalue}%)`;
}

window.addEventListener("scroll", calcScrollValue);
window.addEventListener("load", calcScrollValue);
