function Navbar() {
    return `
    <div id="nav">
    <div id="Navheader">
                
        <div id="LogoDiv">
            <img src="./logo.png" alt="">
        </div>

        <div id="NavLinks">
            <a href="./TechNova.html">Dashboard</a>

            <a href="./products.html">Products</a>

            <a href="./orders.html">Orders</a>
        </div>

        <div id="AdminProfile">
            <i class="fa-solid fa-user"></i>
            <span>Admin</span>
        </div>

    </div>
</div>
    `
}

export default Navbar