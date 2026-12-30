const profileForm = document.getElementById("profileForm");
const message = document.getElementById("message");
const profileCard = document.getElementById("profileCard");

profileForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const bio = document.getElementById("bio").value.trim();
    const image_url = document.getElementById("image_url").value.trim();

    try {
        const response = await fetch("/profile", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: name,
                bio: bio,
                image_url: image_url
            })
        });

        const data = await response.json();

        if (!response.ok) {
            message.textContent = data.error;
            profileCard.replaceChildren();
            return;
        }

        message.textContent = "Profile card created successfully!";

        const card = document.createElement("div");
        card.className = "profile-card";

        const image = document.createElement("img");
        image.src = data.image_url;
        image.alt = data.name;

        const heading = document.createElement("h2");
        heading.textContent = data.name;

        const paragraph = document.createElement("p");
        paragraph.textContent = data.bio;

        card.append(image, heading, paragraph);
        profileCard.replaceChildren(card);

    } catch (error) {
        message.textContent = "Something went wrong. Please try again.";
    }
});