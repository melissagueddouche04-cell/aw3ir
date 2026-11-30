function validateEmail(email) {
    const re =
        /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
}

// 4. Afficher le nombre de caractères saisis en temps réel
function calcNbChar(id) {
    const input = document.querySelector(`#${id}`);
    const countElement = input.closest(".row").querySelector("[data-count]");
    if (countElement) {
        countElement.textContent = input.value.length + " car.";
    }
}

// 6. Afficher la liste des contacts dans le tableau HTML
function displayContactList() {
    const contactList = contactStore.getList();
    const tbody = document.querySelector("table tbody");
    tbody.innerHTML = "";

    for (const contact of contactList) {
        tbody.innerHTML += `
            <tr>
                <td>${contact.name}</td>
                <td>${contact.firstname}</td>
                <td>${contact.date}</td>
                <td><a href="http://maps.google.com/maps?q=${encodeURIComponent(contact.adress)}" target="_blank">${contact.adress}</a></td>
                <td><a href="mailto:${contact.mail}">${contact.mail}</a></td>
            </tr>
        `;
    }
}

window.onload = function () {
    console.log("DOM ready!");

    // Afficher les contacts déjà sauvegardés au chargement de la page
    displayContactList();

    const myModal = new bootstrap.Modal(document.getElementById("myModal"));
    const modalTitle = document.querySelector(".modal-title");
    const modalBody = document.querySelector(".modal-body");

    // Soumission du formulaire
    document.querySelector("form").addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.querySelector("#name").value.trim();
        const firstname = document.querySelector("#firstname").value.trim();
        const birthday = document.querySelector("#birthday").value;
        const address = document.querySelector("#address").value.trim();
        const email = document.querySelector("#email").value.trim();

        const birthdayDate = new Date(birthday);
        const birthdayTimestamp = birthdayDate.getTime();
        const nowTimestamp = Date.now();

        if (name.length < 5 || firstname.length < 5 || address.length < 5) {
            modalTitle.textContent = "Erreur dans le formulaire";
            modalBody.textContent = "Les champs Nom, Prénom et Adresse postale doivent contenir au moins 5 caractères.";
            myModal.show();
        } else if (!birthday || birthdayTimestamp > nowTimestamp) {
            modalTitle.textContent = "Erreur dans le formulaire";
            modalBody.textContent = "Veuillez saisir une date de naissance valide (pas dans le futur).";
            myModal.show();
        } else if (!validateEmail(email)) {
            modalTitle.textContent = "Erreur dans le formulaire";
            modalBody.textContent = "Veuillez saisir une adresse mail valide.";
            myModal.show();
        } else {
            // Formulaire valide : ajout dans le store JSON + rafraîchissement du tableau
            contactStore.add(name, firstname, birthday, address, email);
            displayContactList();

            modalTitle.textContent = `Bienvenue ${firstname} ${name}`;
            modalBody.innerHTML = `
                <p>Le contact a bien été ajouté à la liste.</p>
                <p>Adresse : <a href="http://maps.google.com/maps?q=${encodeURIComponent(address)}" target="_blank">${address}</a></p>
            `;
            myModal.show();
        }
    });

    // Bouton GPS
    document.querySelector("#gps").addEventListener("click", function (event) {
        event.preventDefault();
        getLocation();
    });

    // Bouton Reset de la liste des contacts
    document.querySelector("#reset").addEventListener("click", function (event) {
        event.preventDefault();
        contactStore.reset();
        displayContactList();
    });
};