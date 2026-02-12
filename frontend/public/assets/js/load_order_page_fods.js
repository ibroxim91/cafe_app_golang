
async function loadCategories() {
    try {
        const response = await window.go.main.App.GetCategories();
        console.log('categories', response);
        return response;
    } catch (error) {
        console.error('categories yuklashda xatolik:', error);
    }
}

async function loadWaitersfetch() {
    const waitersResponse = await window.go.handlers.PersonalApp.GetPersonal();
    const waiters = waitersResponse;

    waiters.forEach((waiter) => {
        if (waiter.role !== 'waiter') {
            return;
        }
        const waiterNode = waiterTemplate.content.firstElementChild.cloneNode(true);
        if (!waiterNode) {
            return;
        }

        const cardElement = waiterNode.querySelector('.waiter-card');
        if (cardElement) {
            cardElement.dataset.waiterId = waiter.id;
            if (savedWaiterId && Number(savedWaiterId) === waiter.id) {
                cardElement.classList.add('active');
            }
            cardElement.addEventListener('click', () => {
                if (typeof setWaiter === 'function') {
                    setWaiter(waiter.id);
                }

                waitersContainer.querySelectorAll('.waiter-card').forEach((card) => card.classList.remove('active'));
                cardElement.classList.add('active');
            });
        }

        const nameElement = waiterNode.querySelector('.waiter-name');
        if (nameElement) {
            const firstName = waiter.first_name || '';
            const lastName = waiter.last_name || '';
            nameElement.textContent = `${firstName} ${lastName}`.trim();
        }

        waitersContainer.appendChild(waiterNode);
    });


}







async function initOrderPageData() {

    let cartItems = document.querySelector('#cartItems');
    let cartSummaryFixed = document.querySelector('.cart-summary-fixed');
    if (cartItems && cartSummaryFixed) {
        cartSummaryFixed.style.width = cartItems.offsetWidth + 'px';
    }

    const categoryContainer = document.querySelector('.categories-scroll-container');

    if (categoryContainer) {
        const categoryApiUrl = categoryContainer.dataset.apiUrl;
        const categoryTemplate = document.getElementById('categoryButtonTemplate');

        const activateButton = (activeButton) => {
            categoryContainer.querySelectorAll('.category-btn').forEach((btn) => btn.classList.remove('active'));
            activeButton.classList.add('active');
        };

        const attachCategoryClickHandler = (button, categoryId) => {
            button.addEventListener('click', (event) => {
                event.preventDefault();
                activateButton(button);
                if (typeof setCategory === 'function') {
                    setCategory(categoryId);
                }
            });
        };

        categoryContainer.querySelectorAll('.category-btn').forEach((button) => {
            const categoryId = button.dataset.categoryId || 'all';
            attachCategoryClickHandler(button, categoryId);
        });

        if (categoryApiUrl && categoryTemplate && 'content' in categoryTemplate) {
            const categoriesResponse = await loadCategories();
            const categories = categoriesResponse;
            console.log('categories', categories);
            categories.forEach((category) => {
                const buttonNode = categoryTemplate.content.firstElementChild.cloneNode(true);
                if (!buttonNode) {
                    return;
                }

                buttonNode.dataset.categoryId = category.id;

                const nameNode = buttonNode.querySelector('.category-name');
                if (nameNode) {
                    nameNode.textContent = category.name;
                    nameNode.id = category.id;
                }

                attachCategoryClickHandler(buttonNode, category.id);
                categoryContainer.appendChild(buttonNode);
            });

        }
    }

    const foodsGrid = document.getElementById('foodsGrid');
    const foodTemplate = document.getElementById('foodCardTemplate');
    const waitersContainer = document.getElementById('waitersContainer');
    const waiterTemplate = document.getElementById('waiterCardTemplate');

    if (foodsGrid && foodTemplate && 'content' in foodTemplate) {
        const foodsApiUrl = foodsGrid.dataset.apiUrl;
        if (!foodsApiUrl) {
            return;
        }

        const statusClassMap = {
            today_not: 'bg-danger-card',
            over: 'bg-warning-card',
            not_active: 'bg-secondary-card',
        };

        const statusLabelMap = {
            active: 'Mavjud',
            today_not: 'Tayyorlanmadi',
            over: 'Tugagan',
            not_active: 'Faol emas',
        };
        console.log('Axios baseURL:', axios.defaults.baseURL);


        const foodsResponse = await window.go.main.App.GetFoods();
        const foods = foodsResponse;

        foods.forEach((food) => {
            const cardNode = foodTemplate.content.firstElementChild.cloneNode(true);
            if (!cardNode) {
                return;
            }

            cardNode.setAttribute('data-categoryId', food.category_id ?? '');

            const cardElement = cardNode.querySelector('.card');
            if (cardElement) {
                Object.values(statusClassMap).forEach((className) => cardElement.classList.remove(className));
                const statusClass = statusClassMap[food.status];
                if (statusClass) {
                    cardElement.classList.add(statusClass);
                }

                cardElement.addEventListener('click', () => {
                    if (food.status === 'active' && typeof addToCart === 'function') {
                        addToCart(food.id, food.name, food.price, food.price_kg, food.weight_type);
                    }
                });
            }

            const imageElement = cardNode.querySelector('img');
            if (imageElement) {
                imageElement.src = food.image ? food.image : '/assets/images/food_placeholder.png';
                imageElement.alt = food.name || 'Taom';
            }

            const statusBadge = cardNode.querySelector('.status-badge');
            if (statusBadge) {
                const statusText = statusLabelMap[food.status] || '';
                statusBadge.textContent = statusText;
                statusBadge.classList.toggle('d-none', food.status === 'active');
            }

            const foodNameNode = cardNode.querySelector('.food-name-text');
            if (foodNameNode) {
                foodNameNode.textContent = food.name || '';
            }

            const priceNode = cardNode.querySelector('.price-text');
            if (priceNode) {
                if (typeof formatPrice === 'function') {
                    priceNode.textContent = formatPrice(food.price);
                } else {
                    priceNode.textContent = food.price || '';
                }
            }

            foodsGrid.appendChild(cardNode);
        });
    }

    if (waitersContainer && waiterTemplate && 'content' in waiterTemplate) {
        const waitersApiUrl = waitersContainer.dataset.apiUrl;
        if (!waitersApiUrl) {
            return;
        }
        // waiters fetch with fetch api


    }

    await loadWaitersfetch()
}


