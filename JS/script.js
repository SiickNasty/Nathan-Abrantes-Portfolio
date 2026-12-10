console.log("JavaScript is working!");

function showPage(pageId)
{
    const pages = document.querySelectorAll(".page");
    for (let i = 0; i < pages.length; i++)
    {
        pages[i].classList.remove("active");
    }
    document.getElementById(pageId).classList.add("active");
}