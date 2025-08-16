document.addEventListener("DOMContentLoaded", () => {
    const currentPage = window.location.pathname.split("/").pop();
    localStorage.setItem("lastVisitedPage", currentPage);

    let lastPage = localStorage.getItem("lastVisitedPage");
    document.getElementById("lastPage").textContent = `Last visited page: ${lastPage}`;
});

// Session storage visit count
if (sessionStorage.getItem("visitCount")) {
    let count = parseInt(sessionStorage.getItem("visitCount"));
    count++;
    sessionStorage.setItem("visitCount", count);
} else {
    sessionStorage.setItem("visitCount", 1);
}

document.getElementById("visitCount").textContent =
    `You have visited ${sessionStorage.getItem("visitCount")} pages this session.`;
