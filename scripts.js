const convertButton = document.querySelector('.convert-button');
const currencySelectTo = document.querySelector('.currency-select'); 
const currencySelectFrom = document.querySelector('.currency-select-from'); 
const inputCurrency = document.querySelector('.input-currency'); 

// Banco de dados das moedas
const currencyData = {
    real: { rate: 1, name: 'Real Brasileiro', img: './assets/real.png', locale: 'pt-BR', curr: 'BRL' },
    dolar: { rate: 5.25, name: 'Dólar Americano', img: './assets/dolar.png', locale: 'en-US', curr: 'USD' },
    euro: { rate: 6.20, name: 'Euro', img: './assets/euro.png', locale: 'de-DE', curr: 'EUR' },
    libra: { rate: 6.36, name: 'Libra Esterlina', img: './assets/libra.png', locale: 'en-GB', curr: 'GBP' },
    peso_argentino: { rate: 0.0061, name: 'Peso Argentino', img: './assets/peso_argentino.png', locale: 'es-AR', curr: 'ARS' },
    bitcoin: { rate: 538462.15, name: 'Bitcoin', img: './assets/bitcoin.png', locale: 'en-US', curr: 'BTC' }
};

function convertValues() {
    const rawValue = inputCurrency.value.replace(/\D/g, "");
    const inputCurrencyValue = Number(rawValue) / 100;

    const currencyValueToConvert = document.querySelector('.currency-value-to-convert');
    const currencyValueConverted = document.querySelector('.currency-value');

    const sourceCurrency = currencyData[currencySelectFrom.value];
    const targetCurrency = currencyData[currencySelectTo.value];

    const valueInBRL = inputCurrencyValue * sourceCurrency.rate;
    const finalConvertedValue = valueInBRL / targetCurrency.rate;

    currencyValueToConvert.innerHTML = new Intl.NumberFormat(sourceCurrency.locale, {
        style: 'currency',
        currency: sourceCurrency.curr
    }).format(inputCurrencyValue);

    currencyValueConverted.innerHTML = new Intl.NumberFormat(targetCurrency.locale, {
        style: 'currency',
        currency: targetCurrency.curr
    }).format(finalConvertedValue);
}

function changeCurrency() {
    const sourceCurrency = currencyData[currencySelectFrom.value];
    document.getElementById('currency-name-from').innerHTML = sourceCurrency.name;
    document.querySelector('.toconvert-img').src = sourceCurrency.img;

    const targetCurrency = currencyData[currencySelectTo.value];
    document.getElementById('currency-name').innerHTML = targetCurrency.name;
    document.querySelector('.currency-img').src = targetCurrency.img;

    // NOVIDADE: Se já tiver um valor digitado, força o input a atualizar o símbolo para a nova moeda selecionada
    if (inputCurrency.value !== "") {
        const event = new Event('input');
        inputCurrency.dispatchEvent(event);
    }

    convertValues();
}

// Máscara que formata o número e adiciona o símbolo da moeda em tempo real
inputCurrency.addEventListener('input', (event) => {
    let value = event.target.value.replace(/\D/g, "");
    
    // Se o usuário apagar tudo, deixa a caixa limpa em vez de travar em "R$ 0,00"
    if (value === "") {
        event.target.value = "";
        return;
    }

    value = Number(value) / 100;

    // NOVIDADE: Olha para o select "De" para saber qual símbolo colocar
    const sourceCurrency = currencyData[currencySelectFrom.value];

    // NOVIDADE: Agora usamos style: 'currency' para incluir o símbolo dentro do input
    event.target.value = new Intl.NumberFormat(sourceCurrency.locale, {
        style: 'currency',
        currency: sourceCurrency.curr
    }).format(value);
});

// Ouvintes de eventos
currencySelectFrom.addEventListener('change', changeCurrency);
currencySelectTo.addEventListener('change', changeCurrency);
convertButton.addEventListener('click', convertValues);

