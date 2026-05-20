
let getProduct=document.getElementById("getProduct")
getProduct.addEventListener("submit",addProduct)
let container=document.getElementById("container")

function addProduct(event){
    event.preventDefault()
    let name=getProduct.PName.value
    let brand=getProduct.PBrand.value
    let category=getProduct.PCategory.value
    let price=getProduct.PPrice.value
    let quality=getProduct.PQuality.value
    let image=getProduct.Pimage.value
    let description=getProduct.Pdescription.value
    let status=document.getElementById("PStatus").value

    let obj={name,brand,category,price,quality,image,description,status}
    console.log(obj)
    postData(obj)
}

async function postData(obj){
    await fetch('http://localhost:3000/products',{
        method:"POST",
        body:JSON.stringify(obj),
        headers:{
            "Content-type":"application/json"
        }
    })
}

async function getData(){
    let data=await fetch("http://localhost:3000/products")
    let actualData=await data.json()
    console.log(actualData)
    mapData(actualData)
}
getData()

async function mapData(arr){

    container.innerHTML = ""

    arr.forEach(function(el){

        let tr = document.createElement("tr")
        let imageTd = document.createElement("td")
        let image = document.createElement("img")
        image.src = el.image
        image.style.width = "80px"
        image.style.height = "80px"
        image.style.objectFit = "cover"
        imageTd.append(image)

        let name = document.createElement("td")
        name.innerText = el.name
        let brand = document.createElement("td")
        brand.innerText = el.brand
        let category = document.createElement("td")
        category.innerText = el.category

        let price = document.createElement("td")
        price.innerText = `₹ ${el.price}`

        let quantity = document.createElement("td")
        quantity.innerText = el.quality
        
        let status = document.createElement("td")
        status.innerText = el.status

        let actionTd = document.createElement("td")

        let deleteBtn = document.createElement("button")

        deleteBtn.innerText = "Delete"

        deleteBtn.style.padding = "8px 12px"
        deleteBtn.style.backgroundColor = "red"
        deleteBtn.style.color = "white"
        deleteBtn.style.border = "none"
        deleteBtn.style.borderRadius = "5px"

        deleteBtn.addEventListener("click", async function(){
            await fetch(`http://localhost:3000/products/${el.id}`,{
                method:"DELETE"
            })
            getData()
        })

        actionTd.append(deleteBtn)
        tr.append(imageTd,name,brand,category,price,quantity,status,actionTd)
        container.append(tr)
    })
}


// --------------------------------------------------
async function getUserIdDetails(){
    let uId=userId.value
    let data = await fetch(`http://localhost:3000/products/${uId}`)
    let actualData=await data.json()
    console.log(actualData)

    updateUserForm.PName.value=actualData.name
    updateUserForm.PBrand.value=actualData.brand
    updateUserForm.PCategory.value=actualData.category
    updateUserForm.PPrice.value=actualData.price
    updateUserForm.PQuality.value=actualData.quality
    updateUserForm.Pimage.value=actualData.image
    updateUserForm.PStatus.value=actualData.status

}
updateUserForm.addEventListener("submit",updateData)
async function updateData(){
    event.preventDefault()
    let name=updateUserForm.PName.value
    let brand=updateUserForm.PBrand.value
    let category=updateUserForm.PCategory.value
    let price=updateUserForm.PPrice.value
    let quality=updateUserForm.PQuality.value
    let image=updateUserForm.Pimage.value
    let description=updateUserForm.Pdescription.value
    let status=updateUserForm.PStatus.value
    let obj={name,brand,category,price,quality,image,description,status}

    await fetch(`http://localhost:3000/products/${userId.value}`,{
    method:"PUT",
    body:JSON.stringify(obj),
    headers:{
        "Content-Type":"application/json"
    }
})
}


let delBtn=document.getElementById("delBtn")
let delIdInp=document.getElementById("delId")
delBtn.addEventListener("click",deleteUser)

async function deleteUser(){
    let userId=delIdInp.value
    let data=await fetch(`http://localhost:3000/products/${userId}`,{
        method:"DELETE",
    })
    
let actualData=await data.json()
console.log(actualData)
getData()
}


let Stype = document.getElementById("Stype")
let Sinp = document.getElementById("Sinp")
let Sbtn = document.getElementById("Sbtn")
Sbtn.addEventListener("click", function(event){
    event.preventDefault()
    SearchData()
})

async function SearchData(){
    let type = Stype.value
    let inp = Sinp.value
    let data = await fetch("http://localhost:3000/products")
    let actualData = await data.json()
    let filteredData = actualData.filter(function(el){
        return el[type] == inp
    })
    if(filteredData.length == 0){
        alert("No Data Found")
    }
    else{
        mapData(filteredData)
    }
}

let sortPrice = document.getElementById("sortPrice")
sortPrice.addEventListener("change", sortByPrice)

async function sortByPrice(){
    let value = sortPrice.value
    let data = await fetch("http://localhost:3000/products")
    let actualData = await data.json()
    if(value == "price"){
        actualData.sort(function(a,b){
            return a.price - b.price
        })
    }

    else if(value == "+price"){
        actualData.sort(function(a,b){
            return b.price - a.price
        })
    }
    mapData(actualData)
}


let sortCategory=document.getElementById("sortCategory")
sortCategory.addEventListener("change",filterCategory)
async function filterCategory(){
    let value = sortCategory.value
    if(value == ""){
        getData()
        return
    }
    let data = await fetch(
        `http://localhost:3000/products/?category=${value}`
    )
    let actualData = await data.json()
    mapData(actualData)
}

let stockFilter = document.getElementById("stockFilter")

stockFilter.addEventListener("change", filterStock)

async function filterStock(){

    let value = stockFilter.value

    // agar Stock select hai
    if(value == ""){
        getData()
        return
    }

    let data = await fetch(
        `http://localhost:3000/products/?status=${value}`
    )

    let actualData = await data.json()

    mapData(actualData)
}