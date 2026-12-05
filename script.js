
document.addEventListener("DOMContentLoaded", () => {

    console.log("DOMINUS SYSTEM ONLINE");

    const enterButton = document.querySelector(".enter");

    if (enterButton) {
        enterButton.addEventListener("click", () => {
            console.log("ACCESS REQUESTED");
        });
    }

});
