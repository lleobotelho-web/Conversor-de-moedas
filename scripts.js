const convertButton = document.querySelector('.convert-button');
const currencySelectTo = document.querySelector('.currency-select');
const currencySelectFrom = document.querySelector('.currency-select-from');
const inputCurrency = document.querySelector('.input-currency');

// Banco de dados das moedas (SEM taxa fixa)
const currencyData = {
    real: { name: 'Real Brasileiro', img: './assets/real.png', locale: 'pt-BR', curr: 'BRL' },
    dolar: { name: 'Dólar Americano', img: './assets/dolar.png', locale: 'en-US', curr: 'USD' },
    euro: { name: 'Euro', img: './assets/euro.png', locale: 'de-DE', curr: 'EUR' },
    libra: { name: 'Libra Esterlina', img: './assets/libra.png', locale: 'en-GB', curr: 'GBP' },
    peso_argentino: { name: 'Peso Argentino', img: './assets/peso_argentino.png', locale: 'es-AR', curr: 'ARS' },
    bitcoin: { name: 'Bitcoin', img: './assets/bitcoin.png', locale: 'en-US', curr: 'BTC' }
};

const convertValues = async () => {

    const rawValue = inputCurrency.value.replace(/\D/g, "");
    const inputCurrencyValue = Number(rawValue) / 100;

    let rates = {
        BRL: 1
    };

    try {

        const data = await fetch("https://economia.awesomeapi.com.br/last/USD-BRL,EUR-BRL,GBP-BRL,ARS-BRL,BTC-BRL")
            .then(response => response.json());

        rates = {
            BRL: 1,
            USD: Number(data.USDBRL.bid),
            EUR: Number(data.EURBRL.bid),
            GBP: Number(data.GBPBRL.bid),
            ARS: Number(data.ARSBRL.bid),
            BTC: Number(data.BTCBRL.bid)
        };

    } catch (error) {
        console.log("Erro ao buscar cotação:", error);
    }

    const currencyValueToConvert = document.querySelector('.currency-value-to-convert');
    const currencyValueConverted = document.querySelector('.currency-value');

    const sourceCurrency = currencyData[currencySelectFrom.value];
    const targetCurrency = currencyData[currencySelectTo.value];

    // converte para BRL
    const valueInBRL = inputCurrencyValue * rates[sourceCurrency.curr];

    // converte para moeda destino
    const finalConvertedValue = valueInBRL / rates[targetCurrency.curr];

    currencyValueToConvert.innerHTML = new Intl.NumberFormat(sourceCurrency.locale, {
        style: 'currency',
        currency: sourceCurrency.curr
    }).format(inputCurrencyValue);

    currencyValueConverted.innerHTML = new Intl.NumberFormat(targetCurrency.locale, {
        style: 'currency',
        currency: targetCurrency.curr
    }).format(finalConvertedValue);
};

function changeCurrency() {

    const sourceCurrency = currencyData[currencySelectFrom.value];
    document.getElementById('currency-name-from').innerHTML = sourceCurrency.name;
    document.querySelector('.toconvert-img').src = sourceCurrency.img;

    const targetCurrency = currencyData[currencySelectTo.value];
    document.getElementById('currency-name').innerHTML = targetCurrency.name;
    document.querySelector('.currency-img').src = targetCurrency.img;

    convertValues();
}

// Máscara de moeda
inputCurrency.addEventListener('input', (event) => {

    let value = event.target.value.replace(/\D/g, "");

    if (value === "") {
        event.target.value = "";
        return;
    }

    value = Number(value) / 100;

    const sourceCurrency = currencyData[currencySelectFrom.value];

    event.target.value = new Intl.NumberFormat(sourceCurrency.locale, {
        style: 'currency',
        currency: sourceCurrency.curr
    }).format(value);

});

// Eventos
currencySelectFrom.addEventListener('change', changeCurrency);
currencySelectTo.addEventListener('change', changeCurrency);
convertButton.addEventListener('click', convertValues);
