document.addEventListener("DOMContentLoaded", () => {

    const calcBtn = document.getElementById("calc");
    const resetBtn = document.getElementById("reset");
  
    // ---------- РАССЧЁТ ----------
    calcBtn.addEventListener("click", () => {
      fetch("/calculate/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-CSRFToken": getCookie("csrftoken"),
        },
        body: JSON.stringify({
          amount: document.getElementById("amount").value,
          down: document.getElementById("down").value,
          term: document.getElementById("term").value,
          rate: document.getElementById("rate").value,
          type: document.getElementById("type").value,
        }),
      })
      .then(res => res.json())
      .then(d => {
        document.getElementById("monthly").innerText =
          d.monthly_payment.toLocaleString() + " ₽";
  
        document.getElementById("total-pay").innerText =
          d.total_payment.toLocaleString() + " ₽";
  
        document.getElementById("total-interest").innerText =
          d.total_interest.toLocaleString() + " ₽";
  
        document.getElementById("loan-amount").innerText =
          d.loan_amount.toLocaleString() + " ₽";
  
        document.getElementById("meta").innerText =
          `${document.getElementById("rate").value}% / ${document.getElementById("term").value} лет`;
      });
    });
  
    // ---------- СБРОС ----------
    resetBtn.addEventListener("click", () => {
      document.getElementById("amount").value = 7000000;
      document.getElementById("down").value = 1400000;
      document.getElementById("term").value = 20;
      document.getElementById("rate").value = 8.5;
      document.getElementById("type").value = "annuity";
  
      document.getElementById("monthly").innerText = "— ₽";
      document.getElementById("total-pay").innerText = "— ₽";
      document.getElementById("total-interest").innerText = "— ₽";
      document.getElementById("loan-amount").innerText = "— ₽";
      document.getElementById("meta").innerText = "—";
    });
  
  });
  
  
  // ---------- CSRF ----------
  function getCookie(name) {
    let cookieValue = null;
    if (document.cookie && document.cookie !== "") {
      document.cookie.split(";").forEach(cookie => {
        cookie = cookie.trim();
        if (cookie.startsWith(name + "=")) {
          cookieValue = decodeURIComponent(cookie.slice(name.length + 1));
        }
      });
    }
    return cookieValue;
  }