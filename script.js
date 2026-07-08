let Url = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/";

let currencyDropdowns = document.querySelectorAll(".converter-container select");

let convertButton = document.querySelector(".convert-btn");

let fromCurrency = document.querySelector(".from-box select");
let toCurrency = document.querySelector(".to-box select");

let resultInput = document.querySelector(".result-input");
let conversionResult = document.querySelector(".conversion-result");

// ================= LOAD CURRENCIES =================

for (const dropdown of currencyDropdowns) {

    for (const currency in countryList) {

        let option = document.createElement("option");

        option.innerText = currency;
        option.value = currency;

        if (dropdown.name === "selectfrom" && currency === "USD") {
            option.selected = "USD";
        }

        else if (dropdown.name === "selectto" && currency === "INR") {
            option.selected = "INR";
        }

        dropdown.append(option);
    }

    dropdown.addEventListener("change", (event) => {
        updateFlag(event.target);
    });
}

// ================= UPDATE FLAG =================

const updateFlag = (dropdown) => {

    let currencyCode = dropdown.value;

    let countryCode = countryList[currencyCode];

    let updatedSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;

    let flagImage = dropdown.parentElement.querySelector("img");

    flagImage.src = updatedSrc;
};

// ================= CONVERT =================

convertButton.addEventListener("click", async (event) => {

    event.preventDefault();

    let amountInput = document.querySelector(".amount-input");

    let amountValue = amountInput.value;

    if (amountValue === "" || amountValue <= 0 || isNaN(amountValue)) {

        amountValue = 1;

        amountInput.value = "1";
    }

    let from = fromCurrency.value.toLowerCase();

    let to = toCurrency.value.toLowerCase();

    let newUrl = `${Url}${from}.json`;

    let response = await fetch(newUrl);

    let data = await response.json();

    let rate = data[from][to];

    let result = amountValue * rate;

    resultInput.value = result;

    conversionResult.innerText =
        `${amountValue} ${fromCurrency.value} = ${result} ${toCurrency.value}`;
});

// ================= SWAP =================

const swapButton = document.querySelector(".swap-icon");

const amountInput = document.querySelector(".amount-input");

swapButton.addEventListener("click", () => {

    let temporaryCurrency = fromCurrency.value;

    fromCurrency.value = toCurrency.value;

    toCurrency.value = temporaryCurrency;

    let temporaryAmount = amountInput.value;

    amountInput.value = resultInput.value;

    resultInput.value = temporaryAmount;

    updateFlag(fromCurrency);

    updateFlag(toCurrency);
});