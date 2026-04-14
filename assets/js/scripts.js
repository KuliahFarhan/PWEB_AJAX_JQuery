// Validasi sederhana login
function validateLogin(event) {
    event.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    if (email === "" || password === "") {
        alert("Email dan password tidak boleh kosong");
        return;
    }

    alert("Login berhasil (simulasi)");
    window.location.href = "halaman-konten.html";
}

// Validasi register
function validateRegister(event) {
    event.preventDefault();

    const password = document.getElementById("reg-password").value;
    const confirm = document.getElementById("reg-confirm").value;
    const agreeTerms = document.getElementById("agreeTerms");

    if (password !== confirm) {
        alert("Password tidak sama");
        return;
    }

    if (agreeTerms && !agreeTerms.checked) {
        alert("Silakan setujui Terms and Conditions terlebih dahulu");
        return;
    }

    alert("Register berhasil (simulasi)");
    switchTab("login");
}

function switchTab(tab) {
    const tabButtons = document.querySelectorAll(".tab-btn");
    const panels = document.querySelectorAll(".tab-panel");
    const targetButton = document.querySelector(".tab-btn[data-tab-target='" + tab + "']");
    const targetPanel = document.getElementById("tab-" + tab);

    if (!targetButton || !targetPanel) {
        return;
    }

    tabButtons.forEach(function(button) {
        button.classList.remove("active");
    });
    panels.forEach(function(panel) {
        panel.classList.remove("active");
    });

    targetButton.classList.add("active");
    targetPanel.classList.add("active");
}

document.addEventListener("DOMContentLoaded", function() {
    document.querySelectorAll("[data-tab-target]").forEach(function(button) {
        button.addEventListener("click", function() {
            switchTab(button.dataset.tabTarget);
        });
    });
});