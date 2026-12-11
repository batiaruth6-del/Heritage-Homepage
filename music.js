
document.addEventListener("DOMContentLoaded", () => {

    // PLAY AND PAUSE RECORDINGS
    document.querySelectorAll(".media-play").forEach(button => {

        button.addEventListener("click", () => {

            const card = button.closest(".card");
            const mediaPath = button.dataset.media;
            const mediaType = button.dataset.type;

            let player = card.querySelector(".media-player");

            // Stop other recordings
            document.querySelectorAll(".media-player").forEach(other => {
                if (other !== player) {
                    other.pause();
                    other.remove();
                }
            });

            if (player) {
                if (player.paused) {
                    player.play();
                } else {
                    player.pause();
                }
                return;
            }

            // Create audio or video player
            player = document.createElement(
                mediaType === "video" ? "video" : "audio"
            );

            player.className = "media-player";
            player.src = mediaPath;
            player.controls = true;
            player.preload = "metadata";

            card.querySelector(".card__body").appendChild(player);

            player.play().catch(() => {
                alert("Recording not found. Check your media file.");
            });
        });

    });


    // FILTER RECORDINGS
    const filterButtons = document.querySelectorAll(".filter-pill");
    const recordingCards = document.querySelectorAll("#media-archive .card");

    filterButtons.forEach(button => {

        button.addEventListener("click", event => {

            event.preventDefault();

            const category = button.getAttribute("href").replace("#", "");

            filterButtons.forEach(item => {
                item.classList.remove("filter-pill--active");
            });

            button.classList.add("filter-pill--active");

            recordingCards.forEach(card => {
                card.style.display =
                    category === "media-archive" || card.id === category
                        ? ""
                        : "none";
            });

        });

    });

});
