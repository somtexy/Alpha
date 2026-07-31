// ======================================
// KAIROS FEATURED MARKETS
// ======================================

const heroMarkets = [

{
    id:1,

    category:"Crypto",

    icon:"assets/images/markets/bitcoin.png",

    title:"Bitcoin Up or Down",

    subtitle:"July 23 • 4:10PM UTC",

    currentPrice:"$64,985",

    targetPrice:"$64,758",

    volume:"$22M",

    countdown:"03:01",

    yesOdds:"2.15x",

    noOdds:"1.87x",

    lineColor:"#F59E0B",

    chart:[
        42,44,46,45,48,
        52,55,57,60,63,
        61,64,67,70,72
    ],

    comments:[
        {
            user:"ghachu",
            text:"You can like only one comment."
        },
        {
            user:"NoUsername868",
            text:"👌"
        },
        {
            user:"skibidi",
            text:"Bitcoin looks strong today."
        },
        {
            user:"KairosBot",
            text:"Large buy order detected."
        }
    ]

},

{
    id:2,

    category:"Politics",

    icon:"assets/images/markets/usa.webp",

    title:"Next US Election Winner",

    subtitle:"Election 2028",

    currentPrice:"61%",

    targetPrice:"50%",

    volume:"$13M",

    countdown:"12 Days",

    yesOdds:"1.82x",

    noOdds:"2.42x",

    lineColor:"#3B82F6",

    chart:[
        22,25,28,31,36,
        40,44,48,46,52,
        55,57,59,61
    ],

    comments:[
        {
            user:"John",
            text:"Polling numbers keep rising."
        },
        {
            user:"Anna",
            text:"Still too early."
        },
        {
            user:"MarketWatch",
            text:"Prediction volume increasing."
        }
    ]

},

{
    id:3,

    category:"AI",

    icon:"assets/images/markets/gbt.webp",

    title:"GPT-6 Releases in 2026",

    subtitle:"Artificial Intelligence",

    currentPrice:"82%",

    targetPrice:"80%",

    volume:"$8.7M",

    countdown:"18 Days",

    yesOdds:"1.38x",

    noOdds:"3.10x",

    lineColor:"#A855F7",

    chart:[
        18,21,24,27,35,
        44,48,56,63,69,
        72,78,80,82
    ],

    comments:[
        {
            user:"AI Daily",
            text:"Huge community expectations."
        },
        {
            user:"TechGuy",
            text:"Leaks suggest it's coming."
        }
    ]

},

{
    id:4,

    category:"Sports",

    icon:"assets/images/markets/clw.webp",

    title:"Champions League Winner",

    subtitle:"Football",

    currentPrice:"57%",

    targetPrice:"50%",

    volume:"$4.1M",

    countdown:"4 Days",

    yesOdds:"1.95x",

    noOdds:"2.01x",

    lineColor:"#22C55E",

    chart:[
        31,34,39,44,42,
        46,48,50,53,55,
        57
    ],

    comments:[
        {
            user:"FootballFan",
            text:"This final will be crazy."
        },
        {
            user:"Kairos",
            text:"Highest volume today."
        }
    ]

}

];

const overlay = document.getElementById("authOverlay");
const modal = document.getElementById("authModal");

const login = document.getElementById("loginBtn");
const signup = document.getElementById("signupBtn");

// Mobile buttons
const mobileLogin = document.getElementById("mobileLoginBtn");
const mobileSignup = document.getElementById("mobileSignupBtn");


let timer;


function openModal(){

    clearTimeout(timer);

    overlay.classList.add("show");

}


function closeModal(){

    timer = setTimeout(()=>{

        overlay.classList.remove("show");

    },180);

}


// Desktop buttons
login?.addEventListener("click", openModal);

signup?.addEventListener("click", openModal);


// Mobile buttons
mobileLogin?.addEventListener("click", openModal);

mobileSignup?.addEventListener("click", openModal);


// Close when clicking outside modal
overlay.addEventListener("click", (e)=>{

    if(e.target === overlay){

        overlay.classList.remove("show");

    }

});


// Close with ESC
document.addEventListener("keydown",(e)=>{

    if(e.key === "Escape"){

        overlay.classList.remove("show");

    }

});