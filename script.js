/* -----------------------------------------------------
   LESSON 1: INTRODUCTION TO JAVASCRIPT
   -----------------------------------------------------

   JavaScript makes the website interactive.

   HTML creates the structure.
   CSS controls the appearance.
   JavaScript controls the behaviour.
*/


/* -----------------------------------------------------
   LESSON 2: VARIABLES, FUNCTIONS AND OPERATORS
   ----------------------------------------------------- */

// const means that the variable cannot be reassigned.
// let means that the variable can be changed.

const RESTAURANT_NAME = "Ramsay High";
const STORAGE_KEY = "ramsayHighData";

let currentPage = "dashboard";


/* -----------------------------------------------------
   LESSON 6: JAVASCRIPT OBJECTS
   -----------------------------------------------------

   An object stores related information.

   A menu item has a name, category, price and description.
*/


const starterData = {

    menu: [
        {
            id: 1,
            name: "Wagyu Beef Fillet",
            category: "Main Course",
            price: 38,
            description: "Premium beef with seasonal vegetables.",
            available: true
        },
        {
            id: 2,
            name: "Truffle Mushroom Risotto",
            category: "Main Course",
            price: 24,
            description: "Creamy risotto with black truffle.",
            available: true
        },
        {
            id: 3,
            name: "Burrata Salad",
            category: "Starter",
            price: 15,
            description: "Fresh burrata, tomato and basil.",
            available: true
        },
        {
            id: 4,
            name: "Chocolate Fondant",
            category: "Dessert",
            price: 12,
            description: "Warm chocolate cake with vanilla ice cream.",
            available: true
        },
        {
            id: 5,
            name: "Sea Bass",
            category: "Main Course",
            price: 29,
            description: "Pan-seared sea bass with lemon butter.",
            available: true
        },
        {
            id: 6,
            name: "Espresso",
            category: "Drinks",
            price: 4,
            description: "Freshly brewed Italian espresso.",
            available: true
        }
    ],

    orders: [
        {
            id: 1001,
            customer: "James Wilson",
            table: 2,
            items: [
                { menuId: 1, name: "Wagyu Beef Fillet", quantity: 1, price: 38 },
                { menuId: 6, name: "Espresso", quantity: 2, price: 4 }
            ],
            total: 46,
            status: "Preparing",
            date: new Date().toISOString()
        },
        {
            id: 1002,
            customer: "Sarah Mitchell",
            table: 4,
            items: [
                { menuId: 3, name: "Burrata Salad", quantity: 2, price: 15 }
            ],
            total: 30,
            status: "Completed",
            date: new Date().toISOString()
        }
    ],

    tables: [
        { id: 1, seats: 2, status: "Available" },
        { id: 2, seats: 4, status: "Occupied" },
        { id: 3, seats: 2, status: "Available" },
        { id: 4, seats: 4, status: "Occupied" },
        { id: 5, seats: 6, status: "Available" },
        { id: 6, seats: 4, status: "Available" },
        { id: 7, seats: 2, status: "Available" },
        { id: 8, seats: 6, status: "Available" }
    ],

    staff: [
        { id: 1, name: "Oliver Brown", role: "Head Chef", salary: 3200 },
        { id: 2, name: "Emma Davis", role: "Restaurant Manager", salary: 3500 },
        { id: 3, name: "Noah Wilson", role: "Waiter", salary: 2200 },
        { id: 4, name: "Sophia Taylor", role: "Waitress", salary: 2200 }
    ],

    inventory: [
        { id: 1, name: "Beef Fillet", quantity: 12, unit: "kg", minimum: 5 },
        { id: 2, name: "Fresh Tomatoes", quantity: 3, unit: "kg", minimum: 5 },
        { id: 3, name: "Mushrooms", quantity: 8, unit: "kg", minimum: 3 },
        { id: 4, name: "Coffee Beans", quantity: 2, unit: "kg", minimum: 4 },
        { id: 5, name: "Chocolate", quantity: 10, unit: "kg", minimum: 3 },
        { id: 6, name: "Sea Bass", quantity: 7, unit: "kg", minimum: 3 }
    ]
};


/* -----------------------------------------------------
   LESSON 7: OBJECT-ORIENTED PROGRAMMING
   -----------------------------------------------------

   A class is a blueprint for creating objects.

   Every project can have multiple instances of a class.
*/


class RestaurantManager {

    constructor() {

        // Load saved information or use the starter data.
        this.data = this.loadData();

    }


    /* -------------------------------------------------
       LESSON 8: STORAGE
       -------------------------------------------------

       localStorage saves information in the browser.

       JSON.stringify converts JavaScript data into text.
       JSON.parse converts that text back into JavaScript.
    */

    loadData() {

        const savedData = localStorage.getItem(STORAGE_KEY);

        if (savedData) {

            return JSON.parse(savedData);

        } else {

            return JSON.parse(JSON.stringify(starterData));

        }

    }


    saveData() {

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(this.data)
        );

    }


    /* -------------------------------------------------
       MENU MANAGEMENT
       ------------------------------------------------- */

    addMenuItem(name, category, price, description) {

        const newItem = {

            id: Date.now(),
            name: name,
            category: category,
            price: Number(price),
            description: description,
            available: true

        };

        this.data.menu.push(newItem);

        this.saveData();

        return newItem;

    }


    deleteMenuItem(id) {

        this.data.menu = this.data.menu.filter(
            item => item.id !== id
        );

        this.saveData();

    }


    /* -------------------------------------------------
       ORDER MANAGEMENT
       ------------------------------------------------- */

    createOrder(customer, table, menuId, quantity) {

        const selectedItem = this.data.menu.find(
            item => item.id === Number(menuId)
        );

        if (!selectedItem) {

            showToast("Menu item not found.");
            return;

        }

        if (!selectedItem.available) {

            showToast("This item is unavailable.");
            return;

        }

        // Calculate the order total.
        const total = selectedItem.price * quantity;

        const newOrder = {

            id: Date.now(),
            customer: customer,
            table: Number(table),

            items: [
                {
                    menuId: selectedItem.id,
                    name: selectedItem.name,
                    quantity: quantity,
                    price: selectedItem.price
                }
            ],

            total: total,
            status: "Pending",
            date: new Date().toISOString()

        };

        this.data.orders.push(newOrder);

        // Automatically occupy the selected table.
        const selectedTable = this.data.tables.find(
            tableItem => tableItem.id === Number(table)
        );

        if (selectedTable) {
            selectedTable.status = "Occupied";
        }

        this.saveData();

        return newOrder;

    }


    updateOrderStatus(id) {

        const order = this.data.orders.find(
            item => item.id === id
        );

        if (!order) return;

        // LESSON 3: CONDITIONS

        if (order.status === "Pending") {

            order.status = "Preparing";

        } else if (order.status === "Preparing") {

            order.status = "Completed";

        } else if (order.status === "Completed") {

            order.status = "Completed";

        }

        this.saveData();

    }


    /* -------------------------------------------------
       TABLE MANAGEMENT
       ------------------------------------------------- */

    toggleTable(id) {

        const table = this.data.tables.find(
            item => item.id === id
        );

        if (!table) return;

        if (table.status === "Available") {

            table.status = "Occupied";

        } else {

            table.status = "Available";

        }

        this.saveData();

    }


    /* -------------------------------------------------
       STAFF MANAGEMENT
       ------------------------------------------------- */

    addStaff(name, role, salary) {

        const employee = {

            id: Date.now(),
            name: name,
            role: role,
            salary: Number(salary)

        };

        this.data.staff.push(employee);

        this.saveData();

    }


    deleteStaff(id) {

        this.data.staff = this.data.staff.filter(
            employee => employee.id !== id
        );

        this.saveData();

    }


    /* -------------------------------------------------
       INVENTORY MANAGEMENT
       ------------------------------------------------- */

    updateStock(id, amount) {

        const ingredient = this.data.inventory.find(
            item => item.id === id
        );

        if (!ingredient) return;

        ingredient.quantity = Math.max(
            0,
            ingredient.quantity + amount
        );

        this.saveData();

    }


    /* -------------------------------------------------
       FINANCIAL CALCULATIONS
       ------------------------------------------------- */

    getRevenue() {

        // Only completed orders count as revenue.
        return this.data.orders

            .filter(order => order.status === "Completed")

            .reduce((total, order) => total + order.total, 0);

    }


    getOrderCount() {

        return this.data.orders.length;

    }


    getAverageOrderValue() {

        const completedOrders = this.data.orders.filter(
            order => order.status === "Completed"
        );

        if (completedOrders.length === 0) return 0;

        return this.getRevenue() / completedOrders.length;

    }


    resetData() {

        this.data = JSON.parse(JSON.stringify(starterData));

        this.saveData();

    }

}


/* Create the restaurant manager object. */

const restaurant = new RestaurantManager();


/* -----------------------------------------------------
   LESSON 4: DOM MANIPULATION
   -----------------------------------------------------

   The DOM allows JavaScript to change HTML elements.

   querySelector selects an HTML element.
   addEventListener listens for user interaction.
*/


const content = document.querySelector("#content");

const pageTitle = document.querySelector("#page-title");

const navigation = document.querySelector("#navigation");

document.querySelector("#current-date").textContent =
    new Date().toLocaleDateString("en-IE", {
        weekday: "short",
        day: "numeric",
        month: "short",
        year: "numeric"
    });


/* -----------------------------------------------------
   NAVIGATION
   ----------------------------------------------------- */

navigation.addEventListener("click", function(event) {

    const button = event.target.closest(".nav-button");

    if (!button) return;

    currentPage = button.dataset.page;

    // Change the selected navigation button.
    document.querySelectorAll(".nav-button").forEach(
        item => item.classList.remove("active")
    );

    button.classList.add("active");

    renderPage();

});


/* -----------------------------------------------------
   PAGE RENDERING
   ----------------------------------------------------- */

function renderPage() {

    const pageNames = {

        dashboard: "Dashboard",
        menu: "Menu Management",
        orders: "Orders",
        tables: "Table Management",
        staff: "Staff Management",
        inventory: "Inventory",
        reports: "Financial Reports"

    };

    pageTitle.textContent = pageNames[currentPage];

    // LESSON 3: CONDITIONS

    if (currentPage === "dashboard") {

        renderDashboard();

    } else if (currentPage === "menu") {

        renderMenu();

    } else if (currentPage === "orders") {

        renderOrders();

    } else if (currentPage === "tables") {

        renderTables();

    } else if (currentPage === "staff") {

        renderStaff();

    } else if (currentPage === "inventory") {

        renderInventory();

    } else if (currentPage === "reports") {

        renderReports();

    }

}


/* -----------------------------------------------------
   DASHBOARD
   ----------------------------------------------------- */

function renderDashboard() {

    const revenue = restaurant.getRevenue();

    const orders = restaurant.getOrderCount();

    const occupiedTables = restaurant.data.tables.filter(
        table => table.status === "Occupied"
    ).length;

    const lowStock = restaurant.data.inventory.filter(
        item => item.quantity <= item.minimum
    ).length;

    content.innerHTML = `

        <div class="page-heading">
            <div>
                <h3>Good afternoon, Administrator.</h3>
                <p>Here is what is happening at your restaurant today.</p>
            </div>

            <button class="primary-button" onclick="newOrder()">
                + Create Order
            </button>
        </div>

        <div class="stats-grid">

            <div class="stat-card gold">
                <div class="stat-label">TOTAL REVENUE</div>
                <div class="stat-value">${formatMoney(revenue)}</div>
                <div class="stat-note">Completed orders</div>
            </div>

            <div class="stat-card">
                <div class="stat-label">TOTAL ORDERS</div>
                <div class="stat-value">${orders}</div>
                <div class="stat-note">All recorded orders</div>
            </div>

            <div class="stat-card">
                <div class="stat-label">OCCUPIED TABLES</div>
                <div class="stat-value">${occupiedTables}/${restaurant.data.tables.length}</div>
                <div class="stat-note">Current table status</div>
            </div>

            <div class="stat-card">
                <div class="stat-label">LOW STOCK ALERTS</div>
                <div class="stat-value">${lowStock}</div>
                <div class="stat-note">Ingredients to replenish</div>
            </div>

        </div>

        <div class="dashboard-grid">

            <div class="panel">
                <h3>Recent Orders</h3>
                ${ordersTable(restaurant.data.orders.slice(-5).reverse())}
            </div>

            <div class="panel">
                <h3>Restaurant Overview</h3>

                <p class="stat-label">MENU ITEMS</p>
                <h2 class="report-number">${restaurant.data.menu.length}</h2>

                <br>

                <p class="stat-label">EMPLOYEES</p>
                <h2 class="report-number">${restaurant.data.staff.length}</h2>

                <br>

                <p class="stat-label">AVERAGE COMPLETED ORDER</p>
                <h2 class="report-number">${formatMoney(restaurant.getAverageOrderValue())}</h2>

            </div>

        </div>

        <div class="panel">
            <h3>Inventory Alerts</h3>
            ${inventoryTable(
                restaurant.data.inventory.filter(
                    item => item.quantity <= item.minimum
                )
            )}
        </div>

    `;

}


/* -----------------------------------------------------
   MENU MANAGEMENT
   ----------------------------------------------------- */

function renderMenu() {

    const menuItems = restaurant.data.menu;

    let menuHTML = "";

    // LESSON 5: ARRAYS AND LOOPS

    // forEach goes through every item in the array.
    menuItems.forEach(function(item) {

        menuHTML += `

            <div class="menu-card">

                <div class="category">${escapeHTML(item.category)}</div>

                <h4>${escapeHTML(item.name)}</h4>

                <p>${escapeHTML(item.description)}</p>

                <div class="menu-card-bottom">

                    <strong>${formatMoney(item.price)}</strong>

                    <button class="danger-button"
                        onclick="deleteMenuItem(${item.id})">
                        Delete
                    </button>

                </div>

            </div>

        `;

    });

    content.innerHTML = `

        <div class="page-heading">

            <div>
                <h3>Restaurant Menu</h3>
                <p>Manage your dishes, categories and prices.</p>
            </div>

            <button class="primary-button" onclick="addMenuItem()">
                + Add Menu Item
            </button>

        </div>

        <div class="menu-grid">
            ${menuHTML || "<p class='empty-state'>No menu items available.</p>"}
        </div>

    `;

}


function addMenuItem() {

    const name = prompt("Enter dish name:");

    if (!name || !name.trim()) return;

    const category = prompt(
        "Enter category: Starter, Main Course, Dessert or Drinks"
    );

    if (!category || !category.trim()) return;

    const price = Number(prompt("Enter price in euros:"));

    if (!Number.isFinite(price) || price <= 0) {

        showToast("Please enter a valid price.");
        return;

    }

    const description = prompt("Enter a short description:") || "";

    restaurant.addMenuItem(
        name.trim(),
        category.trim(),
        price,
        description.trim()
    );

    renderMenu();

    showToast("Menu item added.");

}


function deleteMenuItem(id) {

    if (!confirm("Are you sure you want to delete this item?")) return;

    restaurant.deleteMenuItem(id);

    renderMenu();

    showToast("Menu item deleted.");

}


/* -----------------------------------------------------
   ORDER MANAGEMENT
   ----------------------------------------------------- */

function renderOrders() {

    content.innerHTML = `

        <div class="page-heading">

            <div>
                <h3>Order Management</h3>
                <p>Monitor customer orders and kitchen progress.</p>
            </div>

            <button class="primary-button" onclick="newOrder()">
                + New Order
            </button>

        </div>

        <div class="panel">
            ${ordersTable(restaurant.data.orders.slice().reverse())}
        </div>

    `;

}


function newOrder() {

    const customer = prompt("Enter customer name:");

    if (!customer || !customer.trim()) return;

    const availableTables = restaurant.data.tables.filter(
        table => table.status === "Available"
    );

    if (availableTables.length === 0) {

        showToast("No available tables.");
        return;

    }

    const tableOptions = availableTables.map(
        table => table.id
    ).join(", ");

    const tableNumber = Number(
        prompt("Choose a table: " + tableOptions)
    );

    const selectedTable = availableTables.find(
        table => table.id === tableNumber
    );

    if (!selectedTable) {

        showToast("Please select an available table.");
        return;

    }

    const menuOptions = restaurant.data.menu
        .filter(item => item.available)
        .map(item => `${item.id}: ${item.name} (€${item.price})`)
        .join("\n");

    const menuId = Number(
        prompt("Choose a menu item by ID:\n" + menuOptions)
    );

    const selectedItem = restaurant.data.menu.find(
        item => item.id === menuId && item.available
    );

    if (!selectedItem) {

        showToast("Invalid menu selection.");
        return;

    }

    const quantity = Number(
        prompt("Enter quantity:")
    );

    if (!Number.isInteger(quantity) || quantity <= 0) {

        showToast("Enter a valid quantity.");
        return;

    }

    const order = restaurant.createOrder(
        customer.trim(),
        tableNumber,
        menuId,
        quantity
    );

    if (order) {

        currentPage = "orders";
        updateNavigation();
        renderPage();

        showToast("New order created.");

    }

}


function advanceOrder(id) {

    restaurant.updateOrderStatus(id);

    renderPage();

    showToast("Order status updated.");

}


/* Reusable function for displaying order information. */

function ordersTable(orders) {

    if (orders.length === 0) {

        return "<p class='empty-state'>No orders have been recorded.</p>";

    }

    let rows = "";

    orders.forEach(order => {

        const nextAction =
            order.status === "Completed"
                ? "Completed"
                : "Advance Status";

        rows += `

            <tr>

                <td><strong>#${order.id}</strong></td>

                <td>${escapeHTML(order.customer)}</td>

                <td>Table ${order.table}</td>

                <td>${formatMoney(order.total)}</td>

                <td>
                    <span class="status ${order.status.toLowerCase()}">
                        ${order.status}
                    </span>
                </td>

                <td>
                    ${
                        order.status === "Completed"
                        ? "—"
                        : `<button class="secondary-button"
                            onclick="advanceOrder(${order.id})">
                            ${nextAction}
                           </button>`
                    }
                </td>

            </tr>

        `;

    });

    return `

        <table class="data-table">

            <thead>
                <tr>
                    <th>ORDER</th>
                    <th>CUSTOMER</th>
                    <th>TABLE</th>
                    <th>TOTAL</th>
                    <th>STATUS</th>
                    <th>ACTION</th>
                </tr>
            </thead>

            <tbody>${rows}</tbody>

        </table>

    `;

}


/* -----------------------------------------------------
   TABLE MANAGEMENT
   ----------------------------------------------------- */

function renderTables() {

    let tableHTML = "";

    restaurant.data.tables.forEach(table => {

        tableHTML += `

            <div class="table-card">

                <h3>Table ${table.id}</h3>

                <p>${table.seats} seats</p>

                <span class="status ${table.status.toLowerCase()}">
                    ${table.status}
                </span>

                <br><br>

                <button class="secondary-button"
                    onclick="toggleTable(${table.id})">
                    Change Status
                </button>

            </div>

        `;

    });

    content.innerHTML = `

        <div class="page-heading">
            <div>
                <h3>Table Management</h3>
                <p>Monitor seating and restaurant occupancy.</p>
            </div>
        </div>

        <div class="tables-grid">
            ${tableHTML}
        </div>

    `;

}


function toggleTable(id) {

    restaurant.toggleTable(id);

    renderTables();

    showToast("Table status changed.");

}


/* -----------------------------------------------------
   STAFF MANAGEMENT
   ----------------------------------------------------- */

function renderStaff() {

    let rows = "";

    restaurant.data.staff.forEach(employee => {

        rows += `

            <tr>

                <td><strong>${escapeHTML(employee.name)}</strong></td>

                <td>${escapeHTML(employee.role)}</td>

                <td>${formatMoney(employee.salary)}</td>

                <td>
                    <button class="danger-button"
                        onclick="deleteStaff(${employee.id})">
                        Remove
                    </button>
                </td>

            </tr>

        `;

    });

    content.innerHTML = `

        <div class="page-heading">

            <div>
                <h3>Staff Management</h3>
                <p>Manage restaurant employees and positions.</p>
            </div>

            <button class="primary-button" onclick="addStaff()">
                + Add Employee
            </button>

        </div>

        <div class="panel">

            <table class="data-table">

                <thead>
                    <tr>
                        <th>EMPLOYEE</th>
                        <th>POSITION</th>
                        <th>MONTHLY SALARY</th>
                        <th>ACTION</th>
                    </tr>
                </thead>

                <tbody>${rows}</tbody>

            </table>

        </div>

    `;

}


function addStaff() {

    const name = prompt("Employee name:");

    if (!name || !name.trim()) return;

    const role = prompt("Employee position:");

    if (!role || !role.trim()) return;

    const salary = Number(prompt("Monthly salary in euros:"));

    if (!Number.isFinite(salary) || salary < 0) {

        showToast("Please enter a valid salary.");
        return;

    }

    restaurant.addStaff(name.trim(), role.trim(), salary);

    renderStaff();

    showToast("Employee added.");

}


function deleteStaff(id) {

    if (!confirm("Remove this employee?")) return;

    restaurant.deleteStaff(id);

    renderStaff();

    showToast("Employee removed.");

}


/* -----------------------------------------------------
   INVENTORY MANAGEMENT
   ----------------------------------------------------- */

function renderInventory() {

    content.innerHTML = `

        <div class="page-heading">

            <div>
                <h3>Inventory Management</h3>
                <p>Monitor ingredients and stock levels.</p>
            </div>

        </div>

        <div class="panel">

            ${inventoryTable(restaurant.data.inventory, true)}

        </div>

    `;

}


function inventoryTable(items, showActions = false) {

    if (items.length === 0) {

        return "<p class='empty-state'>No inventory alerts.</p>";

    }

    let rows = "";

    items.forEach(item => {

        const percentage = Math.min(
            100,
            (item.quantity / (item.minimum * 2)) * 100
        );

        const isLow = item.quantity <= item.minimum;

        rows += `

            <tr>

                <td><strong>${escapeHTML(item.name)}</strong></td>

                <td>
                    ${item.quantity} ${escapeHTML(item.unit)}
                </td>

                <td>
                    ${item.minimum} ${escapeHTML(item.unit)}
                </td>

                <td>

                    <span class="status ${isLow ? "low" : "available"}">
                        ${isLow ? "Low Stock" : "In Stock"}
                    </span>

                    <div class="stock-bar">
                        <div class="stock-fill"
                            style="width: ${percentage}%;">
                        </div>
                    </div>

                </td>

                ${
                    showActions
                    ? `<td>
                        <button class="secondary-button"
                            onclick="changeStock(${item.id}, 1)">+ Add</button>

                        <button class="secondary-button"
                            onclick="changeStock(${item.id}, -1)">- Remove</button>
                       </td>`
                    : ""
                }

            </tr>

        `;

    });

    return `

        <table class="data-table">

            <thead>
                <tr>
                    <th>INGREDIENT</th>
                    <th>QUANTITY</th>
                    <th>MINIMUM LEVEL</th>
                    <th>STATUS</th>
                    ${showActions ? "<th>ACTION</th>" : ""}
                </tr>
            </thead>

            <tbody>${rows}</tbody>

        </table>

    `;

}


function changeStock(id, amount) {

    restaurant.updateStock(id, amount);

    renderInventory();

    showToast("Inventory updated.");

}


/* -----------------------------------------------------
   LESSON 9: REFLECT
   -----------------------------------------------------

   Reflect is a JavaScript object that provides methods
   for examining and interacting with other objects.

   Reflect.ownKeys() lists an object's properties.
   Reflect.get() retrieves a property value.
   Reflect.has() checks whether a property exists.
*/


function inspectRestaurantObject() {

    const selectedOrder = restaurant.data.orders[0];

    if (!selectedOrder) {

        showToast("There are no orders to inspect.");
        return;

    }

    const properties = Reflect.ownKeys(selectedOrder);

    console.log("Inspecting restaurant order:");

    properties.forEach(property => {

        console.log(
            property,
            Reflect.get(selectedOrder, property)
        );

    });

    console.log(
        "Does this order have a customer?",
        Reflect.has(selectedOrder, "customer")
    );

    showToast("Object inspected. Check the browser console.");

}


/* -----------------------------------------------------
   LESSON 10: DATABASE CONCEPTS
   -----------------------------------------------------

   The application currently stores information using
   localStorage.

   A relational database would instead store information
   in tables connected through primary and foreign keys.

   Example:

   customers
   orders
   menu_items
   order_items

   One customer can have many orders.
   One order can contain many menu items.
*/


/* -----------------------------------------------------
   LESSON 11: MYSQL
   -----------------------------------------------------

   The SQL structure is provided separately in database.sql.

   Browser JavaScript does NOT directly connect to MySQL.

   A real application would use a backend API, for example
   Node.js or PHP, to communicate with the database.
*/


/* -----------------------------------------------------
   REPORTS
   ----------------------------------------------------- */

function renderReports() {

    const completedOrders = restaurant.data.orders.filter(
        order => order.status === "Completed"
    );

    const pendingOrders = restaurant.data.orders.filter(
        order => order.status !== "Completed"
    );

    const revenue = restaurant.getRevenue();

    const average = restaurant.getAverageOrderValue();

    // Demonstration estimate, not actual accounting profit.
    const estimatedCost = revenue * 0.35;

    const estimatedProfit = revenue - estimatedCost;

    content.innerHTML = `

        <div class="page-heading">
            <div>
                <h3>Financial Overview</h3>
                <p>A summary of recorded restaurant activity.</p>
            </div>

            <button class="secondary-button"
                onclick="inspectRestaurantObject()">
                Inspect JavaScript Object
            </button>
        </div>

        <div class="report-grid">

            <div class="panel">
                <p class="stat-label">COMPLETED REVENUE</p>
                <div class="report-number">${formatMoney(revenue)}</div>
            </div>

            <div class="panel">
                <p class="stat-label">ESTIMATED PROFIT</p>
                <div class="report-number">${formatMoney(estimatedProfit)}</div>
            </div>

            <div class="panel">
                <p class="stat-label">AVERAGE ORDER VALUE</p>
                <div class="report-number">${formatMoney(average)}</div>
            </div>

            <div class="panel">
                <p class="stat-label">COMPLETED ORDERS</p>
                <div class="report-number">${completedOrders.length}</div>
            </div>

        </div>

        <div class="panel">

            <h3>Order Statistics</h3>

            <p class="stat-label">COMPLETED ORDERS</p>
            <h2 class="report-number">${completedOrders.length}</h2>

            <br>

            <p class="stat-label">ORDERS STILL IN PROGRESS</p>
            <h2 class="report-number">${pendingOrders.length}</h2>

            <br>

            <p class="stat-label">TOTAL ORDERS</p>
            <h2 class="report-number">${restaurant.data.orders.length}</h2>

        </div>

        <div class="panel">

            <h3>Data Management</h3>

            <p class="stat-label">
                Your demonstration data is saved in this browser.
            </p>

            <br>

            <button class="secondary-button" onclick="exportData()">
                Export JSON Backup
            </button>

            <button class="secondary-button" onclick="importData()">
                Import JSON Backup
            </button>

            <button class="danger-button" onclick="resetData()">
                Reset Demo Data
            </button>

        </div>

    `;

}


/* -----------------------------------------------------
   HELPER FUNCTIONS
   ----------------------------------------------------- */


function formatMoney(value) {

    return new Intl.NumberFormat("en-IE", {

        style: "currency",
        currency: "EUR"

    }).format(value);

}


function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, function(character) {

        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[character];

    });

}


function showToast(message) {

    const toast = document.querySelector("#toast");

    toast.textContent = message;

    toast.classList.add("show");

    setTimeout(function() {

        toast.classList.remove("show");

    }, 2500);

}


function updateNavigation() {

    document.querySelectorAll(".nav-button").forEach(button => {

        button.classList.toggle(
            "active",
            button.dataset.page === currentPage
        );

    });

}


/* -----------------------------------------------------
   EXPORT AND IMPORT DATA
   ----------------------------------------------------- */


function exportData() {

    const dataText = JSON.stringify(
        restaurant.data,
        null,
        4
    );

    const file = new Blob(
        [dataText],
        { type: "application/json" }
    );

    const link = document.createElement("a");

    link.href = URL.createObjectURL(file);

    link.download = "golden-fork-backup.json";

    link.click();

    URL.revokeObjectURL(link.href);

    showToast("Backup exported.");

}


function importData() {

    const fileInput = document.createElement("input");

    fileInput.type = "file";
    fileInput.accept = ".json,application/json";

    fileInput.addEventListener("change", function() {

        const file = fileInput.files[0];

        if (!file) return;

        const reader = new FileReader();

        reader.onload = function(event) {

            try {

                const importedData = JSON.parse(event.target.result);

                const requiredSections = [
                    "menu",
                    "orders",
                    "tables",
                    "staff",
                    "inventory"
                ];

                const validData = requiredSections.every(
                    section => Array.isArray(importedData[section])
                );

                if (!validData) {

                    showToast("Invalid backup file.");
                    return;

                }

                restaurant.data = importedData;

                restaurant.saveData();

                renderPage();

                showToast("Backup imported.");

            } catch (error) {

                showToast("Could not read the backup file.");

            }

        };

        reader.readAsText(file);

    });

    fileInput.click();

}


function resetData() {

    const confirmed = confirm(
        "Reset all data to the original demonstration data?"
    );

    if (!confirmed) return;

    restaurant.resetData();

    renderPage();

    showToast("Demo data restored.");

}


/* -----------------------------------------------------
   START THE APPLICATION
   ----------------------------------------------------- */

// Render the dashboard when the website first opens.

renderPage();

