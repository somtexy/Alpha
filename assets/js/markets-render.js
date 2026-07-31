const grid = document.getElementById("marketsGrid");

const cardTemplate =
document.getElementById("marketCardTemplate");

const optionTemplate =
document.getElementById("optionTemplate");

function showSkeletons(count = 8) {

    grid.innerHTML = "";

    for (let i = 0; i < count; i++) {

        grid.innerHTML += `
            <div class="market-skeleton"></div>
        `;

    }

}

function renderMarkets(data){

    grid.innerHTML="";

    data.forEach((market,index)=>{

        const card =
        cardTemplate.content.cloneNode(true);

        card.querySelector(".market-icon").src =
        market.image;

        card.querySelector(".market-title").textContent =
        market.title;

        card.querySelector(".volume").textContent =
        market.volume;

        card.firstElementChild.style.animationDelay =
(index*70)+"ms";

        const options =
        card.querySelector(".market-options");

        market.options.forEach(option=>{

            const row =
            optionTemplate.content.cloneNode(true);

            row.querySelector(".option-name").textContent =
            option.name;

           const percent =
row.querySelector(".option-percent");

percent.textContent =
option.percent + "%";

const fill =
row.querySelector(".probability-fill");

requestAnimationFrame(()=>{

    fill.style.width =
    option.percent + "%";
 
});

            options.appendChild(row);

        });

     card.querySelector(".bookmark-btn").onclick = (e) => {
            e.currentTarget.classList.toggle("saved");
        };
    

        grid.appendChild(card);

    });

}



const categories = [

"All",

"Sports",

"Crypto",

"Politics",

"AI",

"Entertainment"

];

const categoryBar =
document.getElementById("categoryBar");

categories.forEach((category,index)=>{

    const button =
    document.createElement("button");

    button.className="category-pill";

    if(index===0){

        button.classList.add("active");

    }

    button.innerText=category;

    button.onclick=()=>{

        document
        .querySelectorAll(".category-pill")
        .forEach(button=>
        button.classList.remove("active"));

        button.classList.add("active");

        if(category==="All"){

            renderMarkets(markets);

            return;

        }

        renderMarkets(

            markets.filter(m=>

            m.category===category)

        );

    };

    categoryBar.appendChild(button);

});

let visible = 8;

function update(){

    renderMarkets(

        markets.slice(0,visible)

    );

}

showSkeletons();

setTimeout(() => {

   

}, 1200);

update();

document
.getElementById("loadMore")
.onclick=()=>{

    visible+=8;

    update();

}

