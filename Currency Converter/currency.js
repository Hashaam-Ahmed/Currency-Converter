 const countryList = {
          "AED": "AE", "AFN": "AF", "XCD": "AG", "ALL": "AL", "AMD": "AM", 
          "ANG": "AN", "AOA": "AO", "ARS": "AR", "AUD": "AU", "AZN": "AZ", 
          "BAM": "BA", "BBD": "BB", "BDT": "BD", "XOF": "BE", "BGN": "BG", 
          "BHD": "BH", "BIF": "BI", "BMD": "BM", "BND": "BN", "BOB": "BO", 
          "BRL": "BR", "BSD": "BS", "NOK": "NO", "BWP": "BW", "BYN": "BY", 
          "BZD": "BZ", "CAD": "CA", "CDF": "CD", "XAF": "CF", "CHF": "CH", 
          "CLP": "CL", "CNY": "CN", "COP": "CO", "CRC": "CR", "CUP": "CU", 
          "CVE": "CV", "CZK": "CZ", "DJF": "DJ", "DKK": "DK", "DOP": "DO", 
          "DZD": "DZ", "EGP": "EG", "ERN": "ER", "ETB": "ET", "EUR": "EU", 
          "FJD": "FJ", "FKP": "FK", "GBP": "GB", "GEL": "GE", "GHS": "GH", 
          "GIP": "GI", "GMD": "GM", "GNF": "GN", "GTQ": "GT", "GYD": "GY", 
          "HKD": "HK", "HNL": "HN", "HRK": "HR", "HTG": "HT", "HUF": "HU", 
          "IDR": "ID", "ILS": "IL", "INR": "IN", "IQD": "IQ", "IRR": "IR", 
          "ISK": "IS", "JMD": "JM", "JOD": "JO", "JPY": "JP", "KES": "KE", 
          "KGS": "KG", "KHR": "KH", "KMF": "KM", "KPW": "KP", "KRW": "KR", 
          "KWD": "KW", "KYD": "KY", "KZT": "KZ", "LAK": "LA", "LBP": "LB", 
          "LKR": "LK", "LRD": "LR", "LSL": "LS", "LYD": "LY", "MAD": "MA", 
          "MDL": "MD", "MGA": "MG", "MKD": "MK", "MMK": "MM", "MNT": "MN", 
          "MOP": "MO", "MRU": "MR", "MUR": "MU", "MVR": "MV", "MWK": "MW", 
          "MXN": "MX", "MYR": "MY", "MZN": "MZ", "NAD": "NA", "NGN": "NG", 
          "NIO": "NI", "NPR": "NP", "NZD": "NZ", "OMR": "OM", "PAB": "PA", 
          "PEN": "PE", "PGK": "PG", "PHP": "PH", "PKR": "PK", "PLN": "PL", 
          "PYG": "PY", "QAR": "QA", "RON": "RO", "RSD": "RS", "RUB": "RU", 
          "RWF": "RW", "SAR": "SA", "SBD": "SB", "SCR": "SC", "SDG": "SD", 
          "SEK": "SE", "SGD": "SG", "SLL": "SL", "SOS": "SO", "SRD": "SR", 
          "SSP": "SS", "STN": "ST", "SYP": "SY", "SZL": "SZ", "THB": "TH", 
          "TJS": "TJ", "TMT": "TM", "TND": "TN", "TOP": "TO", "TRY": "TR", 
          "TTD": "TT", "TWD": "TW", "TZS": "TZ", "UAH": "UA", "UGX": "UG", 
          "USD": "US", "UYU": "UY", "UZS": "UZ", "VES": "VE", "VND": "VN", 
          "VUV": "VU", "WST": "WS", "XAF": "CM", "XCD": "AG", "XOF": "SN", 
          "XPF": "PF", "YER": "YE", "ZAR": "ZA", "ZMW": "ZM", "ZWL": "ZW"
        };

        const BASE_URL = "https://api.exchangerate-api.com/v4/latest/";
        const dropdowns = document.querySelectorAll(".dropdown select");
        const btn = document.querySelector("form button");
        const fromCurr = document.querySelector(".from select");
        const toCurr = document.querySelector(".to select");
        const msg = document.querySelector(".msg");
        const swapBtn = document.querySelector(".fa-arrow-right-arrow-left");

        // Populate dropdowns
        for (let select of dropdowns) {
          for (let currCode in countryList) {
            let newOption = document.createElement("option");
            newOption.innerText = currCode;
            newOption.value = currCode;
            if (select.name === "from" && currCode === "USD") {
              newOption.selected = "selected";
            } else if (select.name === "to" && currCode === "INR") {
              newOption.selected = "selected";
            }
            select.append(newOption);
          }

          select.addEventListener("change", (evt) => {
            updateFlag(evt.target);
          });
        }

        // Update exchange rate
        const updateExchangeRate = async () => {
          let amount = document.querySelector(".amount input");
          let amtVal = parseFloat(amount.value);
          
          msg.innerText = "Loading...";
          
          if (isNaN(amtVal) || amtVal < 0) {
            amtVal = 1;
            amount.value = "1";
          }

          try {
            // Using a more reliable API
            const URL = `${BASE_URL}${fromCurr.value}`;
            console.log("Fetching:", URL);
            
            let response = await fetch(URL);
            
            if (!response.ok) {
              throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            let data = await response.json();
            console.log("API Response:", data);
            
            if (data.rates && data.rates[toCurr.value]) {
              let rate = data.rates[toCurr.value];
              let finalAmount = (amtVal * rate).toFixed(2);
              msg.innerText = `${amtVal} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;
            } else {
              throw new Error("Conversion rate not available");
            }
            
          } catch (error) {
            console.error("Error:", error);
            
            // Fallback rates for major currencies
            const fallbackRates = {
              "USD": { "EUR": 0.85, "GBP": 0.73, "INR": 82.5, "JPY": 110.5, "CAD": 1.35 },
              "EUR": { "USD": 1.18, "GBP": 0.86, "INR": 97.2, "JPY": 130.1, "CAD": 1.59 },
              "GBP": { "USD": 1.37, "EUR": 1.16, "INR": 113.2, "JPY": 151.5, "CAD": 1.85 },
              "INR": { "USD": 0.012, "EUR": 0.0103, "GBP": 0.0088, "JPY": 1.34, "CAD": 0.016 }
            };
            
            if (fallbackRates[fromCurr.value] && fallbackRates[fromCurr.value][toCurr.value]) {
              let rate = fallbackRates[fromCurr.value][toCurr.value];
              let finalAmount = (amtVal * rate).toFixed(2);
              msg.innerText = `${amtVal} ${fromCurr.value} = ${finalAmount} ${toCurr.value} (approx)`;
            } else {
              msg.innerText = "Service temporarily unavailable. Please try popular currencies like USD, EUR, GBP, INR.";
            }
          }
        };

        // Update flag images
        const updateFlag = (element) => {
          let currCode = element.value;
          let countryCode = countryList[currCode];
          if (countryCode) {
            let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
            let img = element.parentElement.querySelector("img");
            img.src = newSrc;
          }
        };

        // Swap currencies
        const swapCurrencies = () => {
          let temp = fromCurr.value;
          fromCurr.value = toCurr.value;
          toCurr.value = temp;
          updateFlag(fromCurr);
          updateFlag(toCurr);
          updateExchangeRate();
        };

        // Event listeners
        btn.addEventListener("click", (evt) => {
          evt.preventDefault();
          updateExchangeRate();
        });

        if (swapBtn) {
          swapBtn.addEventListener("click", swapCurrencies);
        }

        // Auto-update on input with debouncing
        let timeoutId;
        const amountInput = document.querySelector(".amount input");
        amountInput.addEventListener("input", () => {
          clearTimeout(timeoutId);
          timeoutId = setTimeout(updateExchangeRate, 500);
        });

        fromCurr.addEventListener("change", updateExchangeRate);
        toCurr.addEventListener("change", updateExchangeRate);

        // Initialize on page load
        window.addEventListener("load", updateExchangeRate);