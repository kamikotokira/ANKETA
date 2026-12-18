const form = document.getElementById("employeeForm");

const licenseCheckbox = document.getElementById("license");
const licenseField = document.getElementById("licenseField");
const licenseNumber = document.getElementById("licenseNumber");

const result = document.getElementById("result");
const employeeCard = document.getElementById("employeeCard");

const phoneInput = document.getElementById("phone");

// появление водительского удостоверения
licenseCheckbox.addEventListener("change", function () {

    licenseField.classList.toggle(
        "d-none",
        !licenseCheckbox.checked
    );

    licenseNumber.required = licenseCheckbox.checked;

    if (!licenseCheckbox.checked) {
        licenseNumber.value = "";
    }
});

// Проверка телефона
phoneInput.addEventListener("input", function () {

    const phonePattern = /^[0-9+()\s-]*$/;

    if (!phonePattern.test(phoneInput.value)) {
        phoneInput.setCustomValidity(
            "Разрешены только цифры и символы +, -, (, )."
        );
    } else {
        phoneInput.setCustomValidity("");
    }
});

// Минимальный возраст 18 лет
const birthdateInput = document.getElementById("birthdate");

const today = new Date();

const maxBirthdate = new Date(
    today.getFullYear() - 18,
    today.getMonth(),
    today.getDate()
);

birthdateInput.max = maxBirthdate.toISOString().split("T")[0];

// Отправка анкеты
form.addEventListener("submit", function (event) {

    event.preventDefault();

    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    const data = [
        ["ФИО", document.getElementById("fullname").value.trim()],
        ["Дата рождения", birthdateInput.value],
        ["Email", document.getElementById("email").value.trim()],
        ["Телефон", phoneInput.value.trim()],
        ["Отдел", document.getElementById("department").value],
        ["Должность", document.getElementById("position").value.trim()],
        ["Стаж работы", document.getElementById("experience").value + " лет"],
        ["Водительские права", licenseCheckbox.checked ? "Есть" : "Нет"],
        ["Номер удостоверения",
            licenseCheckbox.checked ? licenseNumber.value.trim() : "Не имеется"]
    ];

    employeeCard.replaceChildren();

    data.forEach(function (item) {

        const paragraph = document.createElement("p");
        paragraph.className = "border-bottom pb-2";

        const strong = document.createElement("strong");
        strong.textContent = item[0] + ": ";

        paragraph.append(strong, document.createTextNode(item[1]));

        employeeCard.appendChild(paragraph);
    });

    form.classList.add("d-none");
    result.classList.remove("d-none");
});

// Повторное заполнение
document.getElementById("backButton").addEventListener("click", function () {

    form.reset();

    licenseField.classList.add("d-none");
    licenseNumber.required = false;

    result.classList.add("d-none");
    form.classList.remove("d-none");
});