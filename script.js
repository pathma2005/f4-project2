async function getMenu() {
    try {
        const response = await fetch(
            "https://storage.googleapis.com/acciojob-open-file-collections/appsmith-uploads/bb3807e9b0bc49958d39563eb1759406.json"
        );

        const data = await response.json();

        const container = document.querySelector(".food-container");
        container.innerHTML = "";

        data.forEach(item => {
            const card = `
                <div class="food-card">
                    <img src="${item.imgSrc}" class="food-img" alt="${item.name}">
                    <h3>${item.name}</h3>
                    <p>$${item.price}/-</p>
                    <button class="add-btn">+</button>
                </div>
            `;
            container.innerHTML += card;
        });

        return data;

    } catch (err) {
        console.error("Error loading menu:", err);
        return [];
    }
}

function takeOrder(menu) {
    return new Promise(resolve => {
        setTimeout(() => {
            const order = { items: [] };
            for (let i = 0; i < 3; i++) {
                const randomIndex = Math.floor(Math.random() * menu.length);
                order.items.push(menu[randomIndex]);
            }

            resolve(order);
        }, 2500);
    });
}

function orderPrep() {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve({ order_status: true, paid: false });
        }, 1500);
    });
}

function payOrder() {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve({ order_status: true, paid: true });
        }, 1000);
    });
}

function thankyouFnc() {
    alert("Thank you for eating with us today!");
}

async function startProcess() {
    try {
        const menu = await getMenu();
        console.log("Menu Loaded:", menu);

        const order = await takeOrder(menu);
        console.log("Order Taken:", order);

        const prepStatus = await orderPrep();
        console.log("Order Prepared:", prepStatus);

        const paymentStatus = await payOrder();
        console.log("Payment Done:", paymentStatus);

        if (paymentStatus.paid) {
            thankyouFnc();
        }

    } catch (error) {
        console.error("Something went wrong:", error);
    }
}

window.onload = startProcess;







