const elLoading = document.getElementById("loading")
const elSkeleton = document.getElementById("skeleton")
const elContainer = document.getElementById("container")
const elCardTEmplate = document.getElementById("cardTemplate")
const elError = document.getElementById("error")



    setTimeout(() => {
        elLoading.classList.add("hidden");
        elSkeleton.classList.remove("hidden")
    }, 1000)



function init () {
    elLoading.classList.remove("hidden")
    fetch("https://json-api.uz/api/project/fn43/cars").then((res) => {
        return res.json()
    }).then((res) => {
        elLoading.classList.add("hidden")
        elSkeleton.classList.remove("hidden")
        ui(res.data)
    }).catch(() => {
        elError.classList.remove("hidden")
        console.log("Hatolik");
    }).finally(() => {
        elSkeleton.remove()
    })
}
init()

function deleteEl (id) {
    fetch(`https://json-api.uz/api/project/fn43/cars/${id}`,{
        method:"DELETE",
    }).then((res) => {
        init()
        console.log("Malumot o'chdi");
    }).then((res) => {})
    .finally(() => {})
}


function ui (cars) {
    elContainer.innerHTML = ""
    cars.forEach(element => {
        const clone = elCardTEmplate.cloneNode(true).content;
        const elTitle = clone.querySelector("h2");
        const elText = clone.querySelector("p");
        const elDeleteBtn = clone.querySelector("button");

        elTitle.innerText = element.name;
        elText.innerText = element.description;
        elDeleteBtn.id = element.id

        elContainer.append(clone)
    });
}

document.addEventListener("click", (evt) => {
    if(evt.target.classList.contains("delete-btn"))
        deleteEl(evt.target.id)
})


document.addEventListener("click", (event) => {
    if(event.target.classList.contains("info-btn")){
        alert("URL Search params mavzusini yahshi organganimda qo'shib qoyaman!")
    }
})
