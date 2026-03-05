const categoryContainer = document.getElementById("categiruesContainer");
const treesContainer = document.getElementById("tressContainer");
const loadingSpinner = document.getElementById("loadingSpinner");

const loadCategories = () => {
    const url = `https://openapi.programming-hero.com/api/categories`;
    fetch(url)
        .then((res) => res.json())
        .then((data) => {
            // console.log(data);
            // console.log(categoryContainer);
            data.categories.forEach((categorie) => {
                // console.log(categorie);
                const btn = document.createElement('button');
                btn.className = "btn btn-outline w-full ";
                categoryContainer.appendChild(btn);
                btn.innerText = categorie.category_name;
                btn.onclick = () => selectCategory(categorie.id,btn);
            });
        });

};

function selectCategory(categoryId,btn){
    console.log(categoryId, btn);
    showLoading();
    
    const allbutton = document.querySelectorAll("#categiruesContainer button, #allTreesbtn");
    console.log(allbutton);
    allbutton.forEach((btn)=>{
        btn.classList.remove("btn-success")
        btn.classList.add("btn-outline")
    })
    btn.classList.add("btn-success");
    btn.classList.remove('btn-outline')
}
function showLoading(){
    loadingSpinner.classList.remove("hidden")
    treesContainer.innerHTML = ""
}
function hideLoading (){
    loadingSpinner.classList.add("hidden")
}
async function loadTrees() {
    showLoading()
    const res = await fetch("https://openapi.programming-hero.com/api/plants")
    const data = await res.json();
    hideLoading()
    displayTrees(data.plants)
};

function displayTrees(trees) {
    console.log(trees);
    trees.forEach((tree) => {
        console.log(tree);
        const card = document.createElement('div');
        card.className = "bg-white shadow-sm rounded-xl";
        card.innerHTML = `
                        <figure>
                            <img src="${tree.image}"
                                alt="${tree.name}" class="h-48 w-full object-cover"/>
                        </figure>
                        <div class="card-body">
                            <h2 class="card-title">${tree.name}</h2>
                            <p class="line-clamp-2">${tree.description}</p>
                                <div class="badge badge-success text-white font-bold">${tree.category}</div>
                            <div class="card-actions justify-between flex items-center">
                                <h2 class="text-xl font-bold  text-[#4ade80]">$${tree.price}</h2>
                                <button class="btn rounded-xl bg-green-500">Buy Now</button>
                            </div>
                        </div>
        `;
        treesContainer.appendChild(card)
    })
};
loadTrees();
loadCategories();
