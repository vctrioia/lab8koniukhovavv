//TOOLTIP INITIALIZATION
const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]');
tooltipTriggerList.forEach(el => {
    new bootstrap.Tooltip(el);
});

//TOAST BUTTON
document.getElementById("showToastBtn").addEventListener("click", () => {
    const toast = new bootstrap.Toast(document.getElementById("myToast"));
    toast.show();
});

//PLANET MODAL
const planetInfo = {
    Mars: "Марс — четверта планета Сонячної системи, відома як Червона планета.",
    Jupiter: "Юпітер — найбільша планета, газовий гігант зі штормами.",
    Saturn: "Сатурн — газовий гігант із найбільш розвиненою системою кілець."
};

document.querySelectorAll(".open-info").forEach(btn => {
    btn.addEventListener("click", () => {
        const planet = btn.dataset.planet;
        const modalBody = document.getElementById("planetModalBody");

        modalBody.innerHTML = `
            <p class="mb-0">${planetInfo[planet]}</p>
        `;

        const modal = new bootstrap.Modal(document.getElementById("planetModal"));
        modal.show();
    });
});
