/* =========================================
   1. HELPER: INDIAN CURRENCY FORMATTER
   ========================================= */
const formatCurrency = (amount) => {
    if (isNaN(amount)) return "₹0";
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0 
    }).format(amount);
};

/* =========================================
   2. FINANCIAL CALCULATORS
   ========================================= */

// --- SIP CALCULATOR ---
function calculateSIP() {
    let P = parseFloat(document.getElementById("sipAmount").value);
    let r = parseFloat(document.getElementById("sipRate").value);
    let n = parseFloat(document.getElementById("sipYears").value);

    if (P && r && n) {
        let monthlyRate = r / 12 / 100;
        let months = n * 12;
        // Formula: P * ({[1 + i]^n - 1} / i) * (1 + i)
        let FV = P * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate);
        let invested = P * months;
        
        document.getElementById("sipResult").innerHTML = 
            `Invested: ${formatCurrency(invested)} <br> 
             <strong>Future Value: ${formatCurrency(FV)}</strong>`;
    }
}

// --- LUMPSUM CALCULATOR ---
function calculateLumpsum() {
    let P = parseFloat(document.getElementById("lumpAmount").value);
    let r = parseFloat(document.getElementById("lumpRate").value);
    let t = parseFloat(document.getElementById("lumpYears").value);

    if (P && r && t) {
        let FV = P * Math.pow(1 + r / 100, t);
        document.getElementById("lumpResult").innerHTML = 
            `<strong>Future Value: ${formatCurrency(FV)}</strong>`;
    }
}

// --- EMI CALCULATOR ---
function calculateEMI() {
    let P = parseFloat(document.getElementById("emiLoan").value);
    let r = parseFloat(document.getElementById("emiRate").value);
    let n = parseFloat(document.getElementById("emiYears").value);

    if (P && r && n) {
        let monthlyRate = r / 12 / 100;
        let months = n * 12;
        let EMI = (P * monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
        
        document.getElementById("emiResult").innerHTML = 
            `<strong>Monthly EMI: ${formatCurrency(EMI)}</strong>`;
    }
}

// --- RETIREMENT PLANNER ---
function calculateRetirement() {
    let currentAge = parseFloat(document.getElementById("currentAge").value);
    let retireAge = parseFloat(document.getElementById("retireAge").value);
    let monthlyExpense = parseFloat(document.getElementById("monthlyExpense").value);
    let inflation = parseFloat(document.getElementById("inflation").value);

    if (currentAge && retireAge && monthlyExpense) {
        let years = retireAge - currentAge;
        // Future Value of Monthly Expense
        let futureExpense = monthlyExpense * Math.pow(1 + inflation / 100, years);
        // Approx Corpus Needed (Rule of thumb: 20 years of annual future expense)
        let corpusNeeded = futureExpense * 12 * 20;

        document.getElementById("retireResult").innerHTML = 
            `Monthly Need: ${formatCurrency(futureExpense)} <br>
             <strong>Corpus Needed: ${formatCurrency(corpusNeeded)}</strong>`;
    }
}

// --- GOAL CALCULATORS (Education, Wedding, Child) ---
function calculateGoal(costId, yearsId, inflId, resultId) {
    let cost = parseFloat(document.getElementById(costId).value);
    let years = parseFloat(document.getElementById(yearsId).value);
    let infl = parseFloat(document.getElementById(inflId).value);

    if (cost && years && infl) {
        let fv = cost * Math.pow(1 + infl / 100, years);
        document.getElementById(resultId).innerHTML = 
            `<strong>Future Cost: ${formatCurrency(fv)}</strong>`;
    }
}

function calculateEducation() { calculateGoal("eduCost", "eduYears", "eduInflation", "eduResult"); }
function calculateWedding() { calculateGoal("wedCost", "wedYears", "wedInflation", "wedResult"); }
function calculateChild() { calculateGoal("childCost", "childYears", "childInflation", "childResult"); }

// --- SWP CALCULATOR (Balance Check) ---
function calculateSWP() {
    let corpus = parseFloat(document.getElementById("swpCorpus").value);
    let rate = parseFloat(document.getElementById("swpRate").value);
    let withdrawal = parseFloat(document.getElementById("swpMonthly").value);

    if (corpus && rate && withdrawal) {
        let monthlyRate = rate / 12 / 100;
        let balance = corpus;
        // Calculate balance after 5 years (60 months)
        for(let i=0; i<60; i++){
            let interest = balance * monthlyRate;
            balance = (balance + interest) - withdrawal;
        }
        document.getElementById("swpResult").innerHTML = 
            `Balance after 5 Years: <br><strong>${formatCurrency(balance)}</strong>`;
    }
}

// --- SIP TOP-UP ---
function calculateSIPTopup() {
    let base = parseFloat(document.getElementById("sipBase").value);
    let topup = parseFloat(document.getElementById("sipTopup").value);
    let years = parseFloat(document.getElementById("sipYears2").value);
    let rate = parseFloat(document.getElementById("sipRate2").value);

    if (base && topup && years && rate) {
        let totalValue = 0;
        let currentSip = base;
        
        // Simplified yearly compounding for Top-up logic
        for (let y = 1; y <= years; y++) {
            let yearlyContribution = currentSip * 12;
            let compoundingYears = years - y + 1; // Years money stays invested
            
            // FV = P * (1+r)^n
            totalValue += yearlyContribution * Math.pow(1 + rate/100, compoundingYears);
            
            currentSip += topup;
        }

        document.getElementById("sipTopupResult").innerHTML = 
            `<strong>Approx Maturity: ${formatCurrency(totalValue)}</strong>`;
    }
}

// --- COST OF DELAY ---
function calculateDelay() {
    let sip = parseFloat(document.getElementById("delayAmount").value);
    let delay = parseFloat(document.getElementById("delayYears").value);
    let rate = parseFloat(document.getElementById("delayRate").value);
    
    // Standard duration assumption: 20 years
    let standardYears = 20;

    if (sip && delay && rate) {
        let mRate = rate / 12 / 100;
        
        // Corpus WITHOUT delay (20 years)
        let n1 = standardYears * 12;
        let fv1 = sip * ((Math.pow(1 + mRate, n1) - 1) / mRate) * (1 + mRate);

        // Corpus WITH delay (20 - delay years)
        let n2 = (standardYears - delay) * 12;
        let fv2 = sip * ((Math.pow(1 + mRate, n2) - 1) / mRate) * (1 + mRate);

        let loss = fv1 - fv2;

        document.getElementById("delayResult").innerHTML = 
            `Cost of Delaying ${delay} Years:<br> 
             <strong style="color:#dc2626;">${formatCurrency(loss)}</strong>`;
    }
}

/* =========================================
   3. UI ANIMATIONS & LOGIC
   ========================================= */

// LOGIN REDIRECT
const loginBtn = document.getElementById("loginRedirect");
if(loginBtn) {
    loginBtn.onclick = () => {
        window.open("https://play.google.com/store/apps/details?id=com.ofaclientapp&pcampaignid=web_share", "_blank");
    };
}

// TESTIMONIAL SLIDER
let testimonials = document.querySelectorAll(".testimonial");
if(testimonials.length > 0) {
    let index = 0;
    setInterval(() => {
        testimonials[index].classList.remove("active");
        index = (index + 1) % testimonials.length;
        testimonials[index].classList.add("active");
    }, 4000);
}

// SCROLL REVEAL (INTERSECTION OBSERVER)
const revealElements = document.querySelectorAll(".reveal, .fade-in, .service-card");
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
            // Optional: Stop observing once revealed
            // revealObserver.unobserve(entry.target); 
        }
    });
}, { threshold: 0.15 });

revealElements.forEach(el => revealObserver.observe(el));

// NUMBER COUNTER ANIMATION
const counters = document.querySelectorAll("[data-count]");
counters.forEach(el => {
    const target = +el.getAttribute('data-count');
    const speed = target / 100; // Adjust speed
    
    const updateCount = () => {
        const count = +el.innerText;
        if(count < target) {
            el.innerText = Math.ceil(count + speed);
            setTimeout(updateCount, 20);
        } else {
            el.innerText = target + "+"; // Add plus sign at end
        }
    };
    
    // Start animation when in view
    const observer = new IntersectionObserver((entries) => {
        if(entries[0].isIntersecting) {
            updateCount();
            observer.disconnect();
        }
    });
    observer.observe(el);
});

// CALCULATOR PAGE REDIRECT LINKS
document.querySelectorAll(".calculator-link").forEach(card => {
    card.addEventListener("click", () => {
        const link = card.dataset.link || card.getAttribute('href');
        if(link) window.location.href = link;
    });
});