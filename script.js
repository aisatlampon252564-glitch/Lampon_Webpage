
document.addEventListener("DOMContentLoaded", function () {

    const enterButton = document.querySelector(".enter-button");

    // Enter portfolio button
    if (enterButton) {

        enterButton.addEventListener("click", function (event) {

            event.preventDefault();

            const destination = this.getAttribute("href");

            document.body.classList.add("page-exit");

            setTimeout(function () {
                window.location.href = destination;
            }, 400);

        });

    }

});
