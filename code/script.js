var foodDatabase = [
    // ITEM 1 IS THE FIRST FOOD CARD.
    { id: 1, name: "Crispy French Fries", category: "Snacks", price: 129, rating: "4.8", tag: "Best seller", description: "Crispy fries with a tasty spice mix.", image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=900&q=85" },
    // ITEM 2 IS THE SECOND FOOD CARD.
    { id: 2, name: "Veg Cheese Burger", category: "Snacks", price: 179, rating: "4.7", tag: "Popular", description: "A veg patty with cheese and fresh toppings.", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=85" },
    // ITEM 3 IS THE THIRD FOOD CARD.
    { id: 3, name: "Italian Pizza", category: "Snacks", price: 249, rating: "4.9", tag: "Chef pick", description: "A crispy pizza base with cheese and fresh toppings.", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=85" },
    // ITEM 4 IS A STARTER.
    { id: 4, name: "Paneer Tikka", category: "Starters", price: 219, rating: "4.8", tag: "Tandoori", description: "Paneer pieces with spices, grilled until golden.", image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=900&q=85" },
    // ITEM 5 IS A STARTER.
    { id: 5, name: "Crispy Spring Rolls", category: "Starters", price: 169, rating: "4.6", tag: "Crispy", description: "Crispy rolls filled with tasty vegetables.", image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=85" },
    // ITEM 6 IS A STARTER.
    { id: 6, name: "Veg Manchurian", category: "Starters", price: 199, rating: "4.7", tag: "Popular", description: "Veg balls mixed in a tasty sauce.", image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=85" },
    // ITEM 7 IS A FULL MEAL.
    { id: 7, name: "Punjabi Thali", category: "Full Course", price: 300, rating: "4.9", tag: "Full meal", description: "A full meal with curry, roti, rice, and sides.", image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=900&q=85" },
    // ITEM 8 IS A FULL MEAL.
    { id: 8, name: "Veg Biryani", category: "Full Course", price: 229, rating: "4.8", tag: "Favourite", description: "Rice cooked with vegetables and spices.", image: "https://i.ibb.co/wZ8TtRsW/image.png" },
    // ITEM 9 IS A FULL MEAL.
    { id: 9, name: "Shahi Paneer", category: "Full Course", price: 240, rating: "4.7", tag: "Creamy", description: "Soft paneer pieces in a creamy gravy.", image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=900&q=85" },
    // ITEM 10 IS A COLD DRINK.
    { id: 10, name: "Classic Cold Coffee", category: "Juices & Beverages", price: 119, rating: "4.8", tag: "Chilled", description: "Cold coffee mixed with chilled milk.", image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=85" },
    // ITEM 11 IS A COLD DRINK.
    { id: 11, name: "Strawberry Shake", category: "Juices & Beverages", price: 139, rating: "4.6", tag: "Refreshing", description: "A sweet and creamy strawberry shake.", image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=900&q=85" },
    // ITEM 12 IS A COLD DRINK.
    { id: 12, name: "Fresh Orange Juice", category: "Juices & Beverages", price: 99, rating: "4.7", tag: "Fresh", description: "Fresh orange juice served cold.", image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=900&q=85" },
    // ITEM 13 IS AN ASIAN DISH.
    { id: 13, name: "Japanese Ramen", category: "Asian", price: 249, rating: "4.9", tag: "Chef pick", description: "Warm noodles served in a tasty soup.", image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=900&q=85" },
    // ITEM 14 IS AN ASIAN DISH.
    { id: 14, name: "Veg Sushi Rolls", category: "Asian", price: 229, rating: "4.7", tag: "Fresh", description: "Rice rolls filled with fresh vegetables.", image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=900&q=85" },
    // ITEM 15 IS AN ASIAN DISH.
    { id: 15, name: "Veg Hakka Noodles", category: "Asian", price: 189, rating: "4.8", tag: "Popular", description: "Noodles cooked with crunchy vegetables.", image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=900&q=85" },
    // ITEM 16 IS A SOUTH INDIAN DISH.
    { id: 16, name: "Masala Dosa", category: "South Indian", price: 149, rating: "4.9", tag: "Favourite", description: "Crispy dosa filled with spiced potatoes.", image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=900&q=85" },
    // ITEM 17 IS A SOUTH INDIAN DISH.
    { id: 17, name: "Idli Sambhar", category: "South Indian", price: 99, rating: "4.6", tag: "Light meal", description: "Soft idlis with sambhar and chutney.", image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=900&q=85" },
    // ITEM 18 IS AN ICE CREAM.
    { id: 18, name: "Belgian Chocolate Ice Cream", category: "Ice Creams", price: 179, rating: "4.8", tag: "Chilled", description: "Smooth and rich chocolate ice cream.", image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=900&q=85" },
    // ITEM 19 IS AN ICE CREAM.
    { id: 19, name: "Vanilla Sundae", category: "Ice Creams", price: 129, rating: "4.7", tag: "Sweet", description: "Vanilla ice cream with a sweet topping.", image: "https://images.unsplash.com/photo-1501446529957-6226bd447c46?auto=format&fit=crop&w=900&q=85" },
    // ITEM 20 IS A DESSERT.
    { id: 20, name: "Brownie Sundae", category: "Desserts", price: 159, rating: "4.9", tag: "Try this", description: "A chocolate brownie with one scoop of ice cream.", image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=85" },
    // ITEM 21 IS A DESSERT.
    { id: 21, name: "Cheesecake", category: "Desserts", price: 179, rating: "4.8", tag: "Sweet", description: "Soft cheesecake with a biscuit base.", image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=900&q=85" }
];

// KEEP THE ITEMS ADDED BY THE USER HERE.
var cart = [];
// KEEP THE ORDERS MADE IN THIS VISIT HERE.
var confirmedOrders = [];

// GET THE MENU AREA FROM THE PAGE.
var menuContainer = document.getElementById("menuGrid");
// GET THE PART THAT SHOWS CART ITEMS.
var cartItemsContainer = document.getElementById("cartItems");
// GET THE BOTTOM PART OF THE CART.
var cartBottomArea = document.getElementById("cartFooter");
// GET THE NUMBER SHOWN ON THE CART BUTTON.
var cartNumber = document.getElementById("cartCount");

// ADD THE RUPEE SIGN BEFORE THE PRICE.
function addRupeeSymbol(amount) {
    // SHOW THE NUMBER IN INDIAN STYLE.
    return "₹" + amount.toLocaleString("en-IN");
}

// MAKE USER TEXT SAFE BEFORE SHOWING IT.
function makeTextSafe(value) {
    // START WITH THE TEXT AS A NORMAL STRING.
    var safeText = String(value);
    // CHANGE AMPERSANDS FIRST SO THEY DO NOT CHANGE AGAIN.
    safeText = safeText.replace(/&/g, "&amp;");
    // CHANGE THE LESS-THAN SIGN INTO TEXT.
    safeText = safeText.replace(/</g, "&lt;");
    // CHANGE THE GREATER-THAN SIGN INTO TEXT.
    safeText = safeText.replace(/>/g, "&gt;");
    // CHANGE DOUBLE QUOTES INTO TEXT.
    safeText = safeText.replace(/"/g, "&quot;");
    // CHANGE SINGLE QUOTES INTO TEXT.
    safeText = safeText.replace(/'/g, "&#39;");
    // SEND BACK THE SAFE TEXT.
    return safeText;
}

// FIND FOOD BY ITS ID NUMBER.
function findFoodById(foodId) {
    // CHECK EACH FOOD ITEM ONE BY ONE.
    for (var i = 0; i < foodDatabase.length; i++) {
        // CHECK IF THIS IS THE FOOD WE NEED.
        if (foodDatabase[i].id === foodId) {
            // SEND THE MATCHING FOOD BACK.
            return foodDatabase[i];
        }
    }
    // SEND BACK NOTHING WHEN THERE IS NO MATCH.
    return null;
}

// SHOW FOOD ITEMS FROM THE CHOSEN GROUP.
function showMenuItems(selectedCategory) {
    // START THE VISIBLE ITEM COUNT AT ZERO.
    var visibleCount = 0;
    // CLEAR THE OLD MENU CARDS.
    menuContainer.innerHTML = "";

    // CHECK EVERY FOOD ITEM IN THE LIST.
    for (var i = 0; i < foodDatabase.length; i++) {
        // SAVE THE CURRENT FOOD ITEM.
        var food = foodDatabase[i];

        // SHOW ALL FOOD OR ONLY THE SELECTED GROUP.
        if (selectedCategory === "All" || food.category === selectedCategory) {
            // ADD ONE FOOD CARD TO THE MENU.
            menuContainer.innerHTML += `
                <article class="food-card">
                    <div class="food-image-wrap">
                        <img src="${food.image}" alt="${food.name}" loading="eager">
                        <span class="food-tag">${food.tag}</span>
                    </div>
                    <div class="food-info">
                        <div class="food-title-row">
                            <h3>${food.name}</h3>
                            <span class="rating"><svg class="icon"><use href="#i-star"></use></svg>${food.rating}</span>
                        </div>
                        <p class="food-description">${food.description}</p>
                        <div class="food-bottom-row">
                            <span class="food-price">${addRupeeSymbol(food.price)}</span>
                            <button class="add-button" type="button" data-id="${food.id}"><svg class="icon"><use href="#i-plus"></use></svg>Add to Cart</button>
                        </div>
                    </div>
                </article>
            `;
            // ADD ONE TO THE VISIBLE ITEM COUNT.
            visibleCount++;
        }
    }

        // SHOW A MESSAGE WHEN THE GROUP IS EMPTY.
        if (visibleCount === 0) {
            menuContainer.innerHTML = '<div class="empty-menu">No food items in this category available</div>';
        }
    }

// ADD A FOOD ITEM TO THE CART.
function addFoodToCart(foodId) {
    // START BY SAYING THE FOOD IS NOT IN CART.
    var foodIsAlreadyInCart = false;

    // CHECK ALL ITEMS ALREADY IN THE CART.
    for (var i = 0; i < cart.length; i++) {
        // CHECK IF THIS FOOD IS ALREADY ADDED.
        if (cart[i].id === foodId) {
            // ADD ONE MORE TO ITS QUANTITY.
            cart[i].quantity++;
            // SAVE THAT THE FOOD WAS FOUND.
            foodIsAlreadyInCart = true;
            // STOP CHECKING THE REST OF THE CART.
            break;
        }
    }

    // ADD A NEW FOOD ROW IF IT WAS NOT FOUND.
    if (!foodIsAlreadyInCart) {
        cart.push({ id: foodId, quantity: 1 });
    }

    // UPDATE THE CART AFTER ADDING FOOD.
    refreshCart();
}

// COUNT ALL ITEMS INSIDE THE CART.
function countCartItems() {
    // START THE COUNT AT ZERO.
    var itemCount = 0;
    // CHECK EACH CART ROW.
    for (var i = 0; i < cart.length; i++) {
        // ADD ITS QUANTITY TO THE TOTAL.
        itemCount += cart[i].quantity;
    }
    // SEND THE FINAL COUNT BACK.
    return itemCount;
}

// FIND THE TOTAL PRICE OF THE FOOD.
function calculateSubtotal() {
    // START THE FOOD TOTAL AT ZERO.
    var subtotal = 0;
    // CHECK EACH ROW IN THE CART.
    for (var i = 0; i < cart.length; i++) {
        // FIND THE FULL FOOD DETAILS.
        var food = findFoodById(cart[i].id);
        // ADD THE PRICE WHEN THE FOOD IS FOUND.
        if (food) {
            subtotal += food.price * cart[i].quantity;
        }
    }
    // SEND BACK THE FOOD TOTAL.
    return subtotal;
}

// FIND THE DELIVERY FEE FOR THIS CART.
function calculateDeliveryFee() {
    // CHARGE 30 RUPEES WHEN THE CART HAS FOOD.
    if (cart.length > 0) {
        return 30;
    }
    // KEEP THE FEE ZERO WHEN THE CART IS EMPTY.
    return 0;
}

// UPDATE THE CART COUNT AND TOTALS.
function refreshCart() {
    // COUNT ALL FOOD ITEMS IN THE CART.
    var itemCount = countCartItems();
    // SHOW THE COUNT IN THE NAVBAR.
    cartNumber.textContent = itemCount;
    // REDRAW THE CART ITEMS.
    showCartItems();
    // UPDATE THE CHECKOUT TOTALS TOO.
    showCheckoutSummary();
}

// SHOW ALL ITEMS THAT ARE IN THE CART.
function showCartItems() {
    // SHOW A MESSAGE WHEN THE CART HAS NO ITEMS.
    if (cart.length === 0) {
        // ADD THE EMPTY CART MESSAGE.
        cartItemsContainer.innerHTML = `
            <div class="empty-state">
                <svg class="icon"><use href="#i-cart"></use></svg>
                <strong>Aw! Your cart is empty</strong>
                <span>Make your Cart happy by introducing it to some of our Delicious Foods!</span>
            </div>
        `;
        // ADD A BUTTON TO GO BACK TO THE MENU.
        cartBottomArea.innerHTML = '<button class="button button-outline full-button" type="button" data-close="cartModal">Go Back To Menu</button>';
        // STOP HERE BECAUSE THERE IS NOTHING ELSE TO SHOW.
        return;
    }

    // CLEAR THE OLD CART ROWS.
    cartItemsContainer.innerHTML = "";
    // CHECK EACH ITEM IN THE CART.
    for (var i = 0; i < cart.length; i++) {
        // FIND THE FULL DETAILS FOR THIS FOOD.
        var food = findFoodById(cart[i].id);
        // SKIP THIS ROW IF THE FOOD WAS NOT FOUND.
        if (!food) {
            continue;
        }

        // ADD THE FOOD NAME, PRICE, AND BUTTONS.
        cartItemsContainer.innerHTML += `
            <div class="cart-item">
                <div class="cart-item-image">
                    <img src="${food.image}" alt="${food.name}">
                </div>
                <div class="cart-item-info">
                    <h4>${food.name}</h4>
                    <p>${addRupeeSymbol(food.price)} each</p>
                    <div class="quantity-controls">
                        <button type="button" data-action="decrease" data-id="${food.id}">-</button>
                        <span>${cart[i].quantity}</span>
                        <button type="button" data-action="increase" data-id="${food.id}">+</button>
                    </div>
                </div>
                <div class="cart-item-right">
                    <span class="cart-item-price">${addRupeeSymbol(food.price * cart[i].quantity)}</span>
                    <button class="remove-button" type="button" data-action="remove" data-id="${food.id}">Delete from Cart</button>
                </div>
            </div>
        `;
    }

    // FIND THE FOOD TOTAL.
    var subtotal = calculateSubtotal();
    // FIND THE DELIVERY COST.
    var delivery = calculateDeliveryFee();
    // ADD THE TOTAL AND CHECKOUT BUTTON.
    cartBottomArea.innerHTML = `
        <div class="cart-summary">
            <div class="summary-line"><span>Items Subtotal</span><strong>${addRupeeSymbol(subtotal)}</strong></div>
            <div class="summary-line"><span>Delivery Fees</span><strong>${addRupeeSymbol(delivery)}</strong></div>
            <div class="summary-line total"><span>Total Payable</span><strong>${addRupeeSymbol(subtotal + delivery)}</strong></div>
            <button class="button button-primary full-button" id="checkoutButton" type="button">Place your Order <svg class="icon"><use href="#i-arrow"></use></svg></button>
        </div>
    `;
}

// SHOW THE PRICE DETAILS IN CHECKOUT.
function showCheckoutSummary() {
    // GET THE PLACE WHERE FOOD NAMES ARE SHOWN.
    var checkoutItems = document.getElementById("checkoutItems");
    // FIND THE FOOD TOTAL.
    var subtotal = calculateSubtotal();
    // FIND THE DELIVERY COST.
    var delivery = calculateDeliveryFee();
    // CLEAR OLD CHECKOUT FOOD ROWS.
    checkoutItems.innerHTML = "";

    // CHECK EACH FOOD ITEM IN THE CART.
    for (var i = 0; i < cart.length; i++) {
        // FIND ITS FULL FOOD DETAILS.
        var food = findFoodById(cart[i].id);
        // SHOW THE ITEM WHEN IT IS FOUND.
        if (food) {
            checkoutItems.innerHTML += `<div class="checkout-item-line"><span>${food.name} × ${cart[i].quantity}</span><strong>${addRupeeSymbol(food.price * cart[i].quantity)}</strong></div>`;
        }
    }

    // SHOW THE FOOD TOTAL.
    document.getElementById("checkoutSubtotal").textContent = addRupeeSymbol(subtotal);
    // SHOW THE DELIVERY COST.
    document.getElementById("checkoutDelivery").textContent = addRupeeSymbol(delivery);
    // SHOW THE FINAL TOTAL.
    document.getElementById("checkoutTotal").textContent = addRupeeSymbol(subtotal + delivery);
}

// OPEN THE POPUP WITH THIS ID.
function openPopup(popupId) {
    // FIND THE POPUP IN THE HTML.
    var popup = document.getElementById(popupId);
    // ADD THE CLASS THAT MAKES IT VISIBLE.
    popup.classList.add("show");
    // STOP THE PAGE FROM SCROLLING BEHIND IT.
    document.body.classList.add("no-scroll");
}

// CLOSE THE POPUP WITH THIS ID.
function closePopup(popupId) {
    // FIND THE POPUP IN THE HTML.
    var popup = document.getElementById(popupId);
    // REMOVE THE CLASS THAT MAKES IT VISIBLE.
    popup.classList.remove("show");

    // CHECK IF ANY OTHER POPUP IS STILL OPEN.
    if (!document.querySelector(".modal-overlay.show")) {
        // ALLOW THE PAGE TO SCROLL AGAIN.
        document.body.classList.remove("no-scroll");
    }
}

// CLOSE EVERY POPUP THAT IS OPEN.
function closeAllPopups() {
    // FIND ALL POPUPS THAT ARE OPEN NOW.
    var openPopups = document.querySelectorAll(".modal-overlay.show");
    // CLOSE EACH OPEN POPUP.
    for (var i = 0; i < openPopups.length; i++) {
        closePopup(openPopups[i].id);
    }
}

// SHOW THE ORDERS MADE IN THIS VISIT.
function showOrderHistory() {
    // GET THE AREA WHERE ORDERS WILL APPEAR.
    var ordersContainer = document.getElementById("ordersContent");

    // SHOW A MESSAGE WHEN THERE ARE NO ORDERS.
    if (confirmedOrders.length === 0) {
        // ADD THE EMPTY ORDER MESSAGE.
        ordersContainer.innerHTML = `
            <div class="empty-state">
                <svg class="icon"><use href="#i-course"></use></svg>
                <strong>No Orders yet</strong>
                <span>Place a few orders to see them here</span>
            </div>
        `;
        // STOP BECAUSE THERE ARE NO ORDERS TO SHOW.
        return;
    }

    // CLEAR THE OLD ORDER LIST.
    ordersContainer.innerHTML = "";
    // CHECK EACH ORDER FROM THIS VISIT.
    for (var i = 0; i < confirmedOrders.length; i++) {
        // SAVE THE CURRENT ORDER.
        var order = confirmedOrders[i];
        // START WITH AN EMPTY MESSAGE FOR THIS ORDER.
        var newOrderMessage = "";
        // SHOW THE MESSAGE ONLY FOR A NEW ORDER.
        if (order.isNew) {
            newOrderMessage = '<div class="order-success">Your order is placed!</div>';
        }
        // START MAKING THE ORDER CARD.
        var orderHTML = `
            <article class="order-card">
                ${newOrderMessage}
                <div class="order-topline"><span>${makeTextSafe(order.orderId)}</span><span class="order-status">Confirmed</span></div>
                <div class="order-details">
                    Name: ${makeTextSafe(order.name)}<br>
                    Phone: ${makeTextSafe(order.phone)}<br>
                    Date: ${makeTextSafe(order.orderDate)}<br>
                    Delivery time: ${makeTextSafe(order.eta)}<br>
                    Address: ${makeTextSafe(order.address)}
                </div>
                <div class="ordered-items">
        `;

        // ADD EACH FOOD ITEM TO THIS ORDER CARD.
        for (var j = 0; j < order.items.length; j++) {
            // SHOW THE FOOD NAME, COUNT, AND PRICE.
            orderHTML += `<div class="order-item-line"><span>${makeTextSafe(order.items[j].name)} × ${order.items[j].quantity}</span><strong>${addRupeeSymbol(order.items[j].price * order.items[j].quantity)}</strong></div>`;
        }

        // ADD THE TOTAL PRICE AT THE END.
        orderHTML += `</div><div class="order-total"><span>Total</span><span>${addRupeeSymbol(order.total)}</span></div></article>`;
        // PUT THIS ORDER CARD ON THE PAGE.
        ordersContainer.innerHTML += orderHTML;
        // DO NOT SHOW THE NEW ORDER MESSAGE AGAIN.
        order.isNew = false;
    }
}

// OPEN OR CLOSE THE MOBILE MENU.
function toggleMobileMenu() {
    // GET THE MENU BUTTON.
    var menuButton = document.getElementById("menuToggle");
    // CHANGE THE BUTTON LINES INTO A CROSS OR BACK.
    menuButton.classList.toggle("open");
    // OPEN OR CLOSE THE SIDE MENU.
    document.body.classList.toggle("mobile-menu-open");
}

// CLOSE THE MOBILE MENU.
function closeMobileMenu() {
    // GET THE MENU BUTTON.
    var menuButton = document.getElementById("menuToggle");
    // CHANGE THE CROSS BACK INTO MENU LINES.
    menuButton.classList.remove("open");
    // HIDE THE SIDE MENU.
    document.body.classList.remove("mobile-menu-open");
}

// CHANGE THE MENU WHEN A CATEGORY IS CLICKED.
document.getElementById("categoryList").addEventListener("click", function (event) {
    // FIND THE CATEGORY BUTTON THAT WAS CLICKED.
    var clickedButton = event.target.closest(".category-button[data-category]");
    // STOP IF THE CLICK WAS NOT ON A CATEGORY BUTTON.
    if (!clickedButton) {
        return;
    }

    // GET ALL CATEGORY BUTTONS.
    var categoryButtons = document.querySelectorAll(".category-button[data-category]");
    // REMOVE THE ACTIVE STYLE FROM EVERY BUTTON.
    for (var i = 0; i < categoryButtons.length; i++) {
        categoryButtons[i].classList.remove("active");
    }

    // MARK THE CLICKED BUTTON AS ACTIVE.
    clickedButton.classList.add("active");
    // SHOW FOOD FROM THE CHOSEN CATEGORY.
    showMenuItems(clickedButton.getAttribute("data-category"));
});

// HANDLE CLICKS ON ADD TO CART BUTTONS.
menuContainer.addEventListener("click", function (event) {
    // FIND THE ADD BUTTON THAT WAS CLICKED.
    var clickedButton = event.target.closest(".add-button");
    // STOP IF THE CLICK WAS NOT ON THAT BUTTON.
    if (!clickedButton) {
        return;
    }

    // ADD THE SELECTED FOOD TO THE CART.
    addFoodToCart(Number(clickedButton.getAttribute("data-id")));
    // SHOW A SMALL ADDED MESSAGE.
    clickedButton.textContent = "Added!";
    // CHANGE THE BUTTON TEXT BACK AFTER A SHORT TIME.
    window.setTimeout(function () {
        // CHANGE IT BACK ONLY IF THE BUTTON IS STILL ON THE PAGE.
        if (clickedButton.isConnected) {
            clickedButton.innerHTML = '<svg class="icon"><use href="#i-plus"></use></svg>Add to cart';
        }
    }, 800);
});

// HANDLE THE PLUS, MINUS, AND REMOVE BUTTONS.
cartItemsContainer.addEventListener("click", function (event) {
    // FIND THE CART BUTTON THAT WAS CLICKED.
    var clickedButton = event.target.closest("button[data-action]");
    // STOP IF THE CLICK WAS NOT ON A CART BUTTON.
    if (!clickedButton) {
        return;
    }

    // READ THE FOOD ID FROM THE BUTTON.
    var foodId = Number(clickedButton.getAttribute("data-id"));
    // READ THE ACTION FROM THE BUTTON.
    var actionName = clickedButton.getAttribute("data-action");

    // CHECK EACH FOOD ROW IN THE CART.
    for (var i = 0; i < cart.length; i++) {
        // FIND THE ROW WITH THE CLICKED FOOD ID.
        if (cart[i].id === foodId) {
            // ADD ONE WHEN THE PLUS BUTTON IS CLICKED.
            if (actionName === "increase") {
                cart[i].quantity++;
            // REMOVE ONE WHEN THE MINUS BUTTON IS CLICKED.
            } else if (actionName === "decrease") {
                cart[i].quantity--;
            }

            // REMOVE THE ROW WHEN ASKED OR WHEN COUNT IS ZERO.
            if (actionName === "remove" || cart[i].quantity <= 0) {
                cart.splice(i, 1);
            }
            // STOP AFTER THE RIGHT FOOD ROW IS UPDATED.
            break;
        }
    }

    // UPDATE THE CART AFTER THE CHANGE.
    refreshCart();
});

// OPEN THE CART WHEN ITS BUTTON IS CLICKED.
document.getElementById("openCartButton").addEventListener("click", function () {
    // CLOSE THE MOBILE MENU FIRST.
    closeMobileMenu();
    // SHOW THE LATEST CART ITEMS.
    showCartItems();
    // OPEN THE CART POPUP.
    openPopup("cartModal");
});

// OPEN THE ORDER HISTORY POPUP.
function openOrders() {
    // UPDATE THE ORDER LIST FIRST.
    showOrderHistory();
    // SHOW THE ORDER POPUP.
    openPopup("ordersModal");
}

// OPEN ORDERS FROM THE NAVBAR.
document.getElementById("ordersButton").addEventListener("click", openOrders);
// OPEN ORDERS FROM THE MENU SECTION.
document.getElementById("menuOrdersButton").addEventListener("click", openOrders);
// OPEN ORDERS FROM THE MOBILE MENU.
document.getElementById("mobileOrdersButton").addEventListener("click", function () {
    // CLOSE THE SIDE MENU FIRST.
    closeMobileMenu();
    // THEN OPEN ORDER HISTORY.
    openOrders();
});

// OPEN CHECKOUT FROM THE CART.
cartBottomArea.addEventListener("click", function (event) {
    // CHECK IF THE CHECKOUT BUTTON WAS CLICKED.
    if (event.target.closest("#checkoutButton")) {
        // ONLY OPEN CHECKOUT WHEN THE CART HAS FOOD.
        if (cart.length > 0) {
            // UPDATE THE CHECKOUT PRICE DETAILS.
            showCheckoutSummary();
            // CLOSE THE CART POPUP.
            closePopup("cartModal");
            // OPEN THE CHECKOUT POPUP.
            openPopup("checkoutModal");
        }
    }
});

// CLOSE A POPUP WHEN ITS CLOSE BUTTON IS CLICKED.
document.addEventListener("click", function (event) {
    // FIND A BUTTON WITH A DATA-CLOSE VALUE.
    var closeButton = event.target.closest("[data-close]");
    // CLOSE THE POPUP NAMED ON THAT BUTTON.
    if (closeButton) {
        closePopup(closeButton.getAttribute("data-close"));
    }
});

// CLOSE A POPUP WHEN THE DARK AREA IS CLICKED.
var overlaysOverModal = document.querySelectorAll(".modal-overlay");
// ADD A CLICK CHECK TO EACH POPUP BACKGROUND.
for (var i = 0; i < overlaysOverModal.length; i++) {
    overlaysOverModal[i].addEventListener("click", function (event) {
        // CLOSE ONLY WHEN THE BACKGROUND ITSELF WAS CLICKED.
        if (event.target === this) {
            closePopup(this.id);
        }
    });
}

// CLOSE MENUS WHEN THE ESCAPE KEY IS PRESSED.
document.addEventListener("keydown", function (event) {
    // CHECK IF THE PRESSED KEY IS ESCAPE.
    if (event.key === "Escape") {
        // CLOSE ALL OPEN POPUPS.
        closeAllPopups();
        // CLOSE THE MOBILE MENU TOO.
        closeMobileMenu();
    }
});

// CHECK THE DETAILS BEFORE PLACING THE ORDER.
document.getElementById("checkoutForm").addEventListener("submit", function (event) {
    // STOP THE PAGE FROM RELOADING.
    event.preventDefault();

    // CLOSE CHECKOUT IF THE CART IS EMPTY.
    if (cart.length === 0) {
        closePopup("checkoutModal");
        return;
    }

    // GET THE NAME FROM THE FORM.
    var customerName = document.getElementById("customerName").value.trim();
    // GET THE PHONE NUMBER FROM THE FORM.
    var customerPhone = document.getElementById("customerPhone").value.trim();
    // GET THE ADDRESS FROM THE FORM.
    var customerAddress = document.getElementById("customerAddress").value.trim();
    // GET THE LANDMARK FROM THE FORM.
    var customerLandmark = document.getElementById("customerLandmark").value.trim();

    // CHECK THE NAME, PHONE NUMBER, AND ADDRESS.
    if (!customerName || !/^[6-9][0-9]{9}$/.test(customerPhone) || !customerAddress) {
        // ASK THE USER TO FIX THE DETAILS.
        alert("Please enter your name, a valid 10-digit phone number, and your address.");
        return;
    }

    // GET THE CURRENT DATE AND TIME.
    var now = new Date();
    // SET THE DELIVERY TIME TO ABOUT 40 MINUTES LATER.
    var etaTime = new Date(now.getTime() + 40 * 60 * 1000);
    // START WITH THE ADDRESS FROM THE FORM.
    var fullAddress = customerAddress;
    // ADD THE LANDMARK WHEN THE USER ENTERED ONE.
    if (customerLandmark !== "") {
        fullAddress = fullAddress + ", " + customerLandmark;
    }
    // MAKE A NEW ORDER USING THE FORM DETAILS.
    var newOrder = {
        orderId: "NFO-" + now.getTime().toString().slice(-7),
        name: customerName,
        phone: customerPhone,
        address: fullAddress,
        orderDate: now.toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" }),
        eta: etaTime.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }) + " (about 40 minutes)",
        items: [],
        total: calculateSubtotal() + calculateDeliveryFee(),
        isNew: true
    };

    // COPY EACH CART ITEM INTO THE NEW ORDER.
    for (var i = 0; i < cart.length; i++) {
        // FIND THE FULL FOOD DETAILS.
        var food = findFoodById(cart[i].id);
        // ADD THE FOOD WHEN IT IS FOUND.
        if (food) {
            newOrder.items.push({ name: food.name, price: food.price, quantity: cart[i].quantity });
        }
    }

    // SAVE THIS ORDER AT THE TOP OF THE LIST.
    confirmedOrders.unshift(newOrder);
    // EMPTY THE CART AFTER THE ORDER IS SAVED.
    cart = [];
    // UPDATE THE EMPTY CART AND ITS TOTALS.
    refreshCart();
    // CLEAR THE CHECKOUT FORM.
    document.getElementById("checkoutForm").reset();
    // CLOSE THE CHECKOUT POPUP.
    closePopup("checkoutModal");
    // OPEN THE ORDER HISTORY.
    openOrders();
});

// COUNT THE WORDS IN A MESSAGE.
function countWords(message) {
    // REMOVE EXTRA SPACES FROM THE MESSAGE.
    var cleanMessage = message.trim();
    // RETURN ZERO WHEN THE MESSAGE IS EMPTY.
    if (cleanMessage === "") {
        return 0;
    }
    // COUNT WORDS BY SPLITTING WHERE SPACES ARE FOUND.
    return cleanMessage.split(/\s+/).length;
}

// GET THE CONTACT MESSAGE BOX.
var contactMessage = document.getElementById("contactDescription");
// UPDATE THE WORD COUNT WHEN THE USER TYPES.
contactMessage.addEventListener("input", function () {
    // COUNT THE WORDS IN THE CURRENT MESSAGE.
    var messageWords = countWords(contactMessage.value);
    // SHOW THE CURRENT COUNT BELOW THE BOX.
    document.getElementById("wordCount").textContent = messageWords + " / 400 words";
    // STOP THE FORM IF THERE ARE TOO MANY WORDS.
    if (messageWords > 400) {
        contactMessage.setCustomValidity("Please keep your message under 400 words.");
    // CLEAR THE WARNING WHEN THE COUNT IS OKAY.
    } else {
        contactMessage.setCustomValidity("");
    }
});

// HANDLE THE CONTACT FORM WHEN IT IS SENT.
document.getElementById("contactForm").addEventListener("submit", function (event) {
    // STOP THE PAGE FROM RELOADING.
    event.preventDefault();
    // GET THE NAME WRITTEN IN THE FORM.
    var customerName = document.getElementById("contactName").value.trim();
    // COUNT THE WORDS IN THE MESSAGE.
    var messageWords = countWords(contactMessage.value);
    // GET THE PLACE WHERE THE THANK YOU NOTE WILL SHOW.
    var feedbackMessage = document.getElementById("contactFeedback");

    // CHECK THAT THE MESSAGE IS NOT TOO LONG.
    if (messageWords > 400) {
        // SHOW A SIMPLE MESSAGE TO THE USER.
        alert("Please keep your message under 400 words.");
        return;
    }

    // SHOW A THANK YOU MESSAGE.
    feedbackMessage.textContent = "Thanks " + customerName + ", your message has been sent, we'll get back to you asap.";
    // MAKE THE THANK YOU MESSAGE VISIBLE.
    feedbackMessage.classList.add("show");
    // CLEAR ALL THE FORM FIELDS.
    document.getElementById("contactForm").reset();
    // RESET THE WORD COUNT TO ZERO.
    document.getElementById("wordCount").textContent = "0 / 400 words";
    // REMOVE ANY OLD WORD COUNT WARNING.
    contactMessage.setCustomValidity("");
});

// SHOW THE LOADING SCREEN FOR FOUR SECONDS.
window.setTimeout(function () {
    // START SLIDING THE LOADER DOWN.
    document.body.classList.add("page-ready");
}, 4000);

// HIDE THE LOADER AFTER ITS SLIDE ENDS.
document.getElementById("loader").addEventListener("transitionend", function (event) {
    // CHECK THAT THE SLIDE ANIMATION HAS FINISHED.
    if (event.propertyName === "transform") {
        // REMOVE THE LOADER FROM THE PAGE.
        this.style.display = "none";
    }
});

// SHOW ALL FOOD ITEMS WHEN THE PAGE OPENS.
showMenuItems("All");
// SHOW THE CURRENT CART COUNT.
refreshCart();

// GET ALL LINKS INSIDE THE MOBILE MENU.
var mobileMenuLinks = document.querySelectorAll(".mobile-menu a");
// CLOSE THE MENU AFTER A LINK IS CLICKED.
for (var i = 0; i < mobileMenuLinks.length; i++) {
    mobileMenuLinks[i].addEventListener("click", closeMobileMenu);
}

// OPEN OR CLOSE THE MOBILE MENU BUTTON.
document.getElementById("menuToggle").addEventListener("click", toggleMobileMenu);
