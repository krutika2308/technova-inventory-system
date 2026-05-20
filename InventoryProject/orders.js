import Navbar from "../Componenets/Navbar.js"
let NavbarContainer=document.getElementById("NavbarContainer")
NavbarContainer.innerHTML=Navbar()

let OrderForm=document.getElementById("OrderForm")
OrderForm.addEventListener("submit",addForm)
async function addForm(event){
    event.preventDefault()
    let Customer_name=OrderForm.CName.value
    let mobile=OrderForm.CMobile.value
    let PurchaseProduct=OrderForm.CPurchased.value
    let Quantity=OrderForm.CQuantity.value
    let Ammount=OrderForm.CAmmount.value
    let Address=OrderForm.CAdress.value
    let PStatus=OrderForm.PStatus.value
    let OrderStatus=OrderForm.OStatus.value

let obj={
   Customer_name,
   mobile,
   PurchaseProduct,
   Quantity,
   Ammount,
   Address,
   PStatus,
   OrderStatus
}
    let data=await fetch("http://localhost:3000/orders",{
        method:"POST",
        body:JSON.stringify(obj),
        headers:{
            "Content-Type":"application/json"
        }
    })
    getData()
    console.log(obj)
}

async function getData(){
    let data=await fetch("http://localhost:3000/orders")
    let actualData=await data.json()
    mapData(actualData)
}
getData()

function mapData(arr){
    container.innerHTML=""
    arr.forEach(function(el){
        let tr=document.createElement("tr")
        let Customer_name=document.createElement("td")
        Customer_name.innerText=el.Customer_name
        let mobile=document.createElement("td")
        mobile.innerText=el.mobile
        let PurchaseProduct=document.createElement("td")
        PurchaseProduct.innerText=el.PurchaseProduct
        let Quantity=document.createElement("td")
        Quantity.innerText=el.Quantity
        let Ammount=document.createElement("td")
        Ammount.innerText=el.Ammount
        let Address=document.createElement("td")
        Address.innerText=el.Address
        let PStatus=document.createElement("td")
        PStatus.innerText=el.PStatus

        let OrderStatus=document.createElement("td")
        OrderStatus.innerText=el.OrderStatus

        let ActionTd = document.createElement("td")
        let deleteBtn = document.createElement("button")
        deleteBtn.innerText = "Delete"
        deleteBtn.className = "deleteBtn"

        deleteBtn.addEventListener("click", async function(){
            await fetch(`http://localhost:3000/orders/${el.id}`,{
                method:"DELETE"})
            getData()
        })

        // APPEND BUTTON
        ActionTd.append(deleteBtn)
                tr.append(Customer_name,mobile,PurchaseProduct,Quantity,Ammount,Address,PStatus,OrderStatus,ActionTd)
                container.append(tr)
            })
        }
// let SearchDiv=document.getElementById("SearchDiv")
// SearchDiv.addEventListener("click",Search)


let Sbtn = document.getElementById("Sbtn")

Sbtn.addEventListener("click", Search)

async function Search(){

    let value = document.getElementById("Sinp").value

    let data = await fetch(`http://localhost:3000/orders?Customer_name=${value}`)

    let actualData = await data.json()

    mapData(actualData)
}
