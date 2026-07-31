// ======================================
// HERO ELEMENTS
// ======================================

const heroIcon = document.getElementById("heroIcon");
const heroCategory = document.getElementById("heroCategory");
const heroTitle = document.getElementById("heroTitle");
const heroSubtitle = document.getElementById("heroSubtitle");

const heroCountdown = document.getElementById("heroCountdown");

const heroPrice = document.getElementById("heroPrice");
const heroTarget = document.getElementById("heroTarget");
const heroCurrent = document.getElementById("heroCurrent");

const heroVolume = document.getElementById("heroVolume");

const yesButton = document.getElementById("yesButton");
const noButton = document.getElementById("noButton");

const heroComments = document.getElementById("heroComments");
const heroSlider = document.getElementById("heroSlider");
const heroIndicators = document.getElementById("heroIndicators");


let currentSlide = 0;

function createIndicators() {

    heroIndicators.innerHTML = "";

    heroMarkets.forEach((_, index) => {

        const dot = document.createElement("span");

        if(index === currentSlide){
            dot.classList.add("active");
        }

        dot.addEventListener("click", () => {

            currentSlide = index;

            updateHero(currentSlide);

            updateIndicators();

        });

        heroIndicators.appendChild(dot);

    });

}

function updateIndicators(){

    const dots = heroIndicators.querySelectorAll("span");

    dots.forEach((dot,index)=>{

        dot.classList.toggle("active", index===currentSlide);

    });

}

// ======================================
// CREATE CHART
// ======================================

const ctx = document.getElementById("heroChart").getContext("2d");

const gradient = ctx.createLinearGradient(0, 0, 0, 320);

gradient.addColorStop(0, "rgba(230,57,70,.45)");
gradient.addColorStop(.35, "rgba(230,57,70,.18)");
gradient.addColorStop(1, "rgba(230,57,70,0)");

let heroChart = new Chart(ctx, {

    type: "line",

    data: {

        labels: Array.from({ length: 20 }, (_, i) => i + 1),

        datasets: [{

            data: [],

            borderColor: "#E63946",

            backgroundColor: gradient,

            fill: true,

            tension: .6,

            borderWidth: 4,

            pointRadius: 0,

            pointHoverRadius: 8,

            pointHoverBackgroundColor: "#ffffff",

            pointHoverBorderColor: "#E63946",

            pointHoverBorderWidth: 3,

            cubicInterpolationMode: "monotone"

        }]

    },

    options: {

        responsive: true,

        maintainAspectRatio: false,

        interaction: {

            intersect: false,

            mode: "index"

        },

        animation:{

        duration:900,

        easing:"easeOutQuart"

        },

        plugins: {

            legend: {

                display: false

            },

            tooltip: {

                enabled: false

            }

        },

        layout: {

            padding: 15

        },

        scales:{

    x:{

        display:true,

        ticks:{

            display:false

        },

        grid:{

            color:"rgba(255,255,255,.05)",

            drawTicks:false,

            drawBorder:false

        }

    },

    y:{

        display:true,

        ticks:{

            display:false

        },

        grid:{

            color:"rgba(255,255,255,.05)",

            drawTicks:false,

            drawBorder:false

        }

    }

},

        elements: {

            line: {

                borderJoinStyle: "round",

                capBezierPoints: true

            }

        }

    }

    

});

Chart.defaults.elements.line.borderCapStyle = "round";

Chart.defaults.elements.line.borderJoinStyle = "round";

// ======================================
// RENDER COMMENTS
// ======================================

// ======================================
// LIVE COMMENT FEED
// ======================================

// ======================================
// RENDER LIVE COMMENTS
// ======================================

const userColors = [
    "#22C55E", // Green
    "#3B82F6", // Blue
    "#E63946", // Crimson
    "#F59E0B", // Orange
    "#A855F7", // Purple
    "#06B6D4", // Cyan
    "#EC4899"  // Pink
];

function renderComments(comments) {

    heroComments.innerHTML = "";

    comments.forEach((comment, index) => {

        const color = userColors[index % userColors.length];

        heroComments.innerHTML += `

            <div class="feed-item">

                <strong style="color:${color}">
                    @${comment.user}
                </strong>

                <span>
                    ${comment.text}
                </span>

            </div>

        `;

    });

}

// ======================================
// SCROLL COMMENTS
// ======================================

// ======================================
// CONTINUOUS COMMENT TICKER
// ======================================

function rotateComments() {

    const first = heroComments.firstElementChild;

    if (!first) return;

    first.classList.add("feed-moving");

    setTimeout(() => {

        heroComments.appendChild(first);

        first.classList.remove("feed-moving");

    }, 600);

}

// ======================================
// UPDATE HERO
// ======================================

function updateHero(index) {

    const market = heroMarkets[index];

    heroIcon.src = market.icon;

    heroCategory.textContent = market.category;

    heroTitle.textContent = market.title;

    heroSubtitle.textContent = market.subtitle;

    heroCountdown.textContent = market.countdown;

    heroPrice.textContent = market.currentPrice;

    heroTarget.textContent = market.targetPrice;

    heroCurrent.textContent = market.currentPrice;

    heroVolume.textContent = market.volume;

    yesButton.textContent = "YES " + market.yesOdds;

    noButton.textContent = "NO " + market.noOdds;

    heroChart.data.datasets[0].data = [...market.chart];

    heroChart.data.datasets[0].borderColor = market.lineColor;

    heroChart.update("active");

    renderComments(market.comments);

}

// ======================================
// HERO ANIMATION
// ======================================

function animateHero(){

    heroSlider.classList.add("hero-changing");

    setTimeout(()=>{

        currentSlide++;

        if(currentSlide >= heroMarkets.length){

            currentSlide = 0;

        }

        

        updateHero(currentSlide);

        updateIndicators();

        heroSlider.classList.remove("hero-changing");

        heroSlider.classList.remove("hero-enter");

        void heroSlider.offsetWidth;

        heroSlider.classList.add("hero-enter");

    },550);

}
// ======================================
// INITIAL LOAD
// ======================================

createIndicators();
updateHero(currentSlide);
updateIndicators();

// ======================================
// AUTO SLIDER
// ======================================

let heroInterval = setInterval(animateHero, 6000);

// ======================================
// PAUSE ON HOVER
// ======================================

heroSlider.addEventListener("mouseenter", () => {

    clearInterval(heroInterval);

});

heroSlider.addEventListener("mouseleave", () => {

    heroInterval = setInterval(animateHero, 6000);

});

setInterval(rotateComments,1500);

