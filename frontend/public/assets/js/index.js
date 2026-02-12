
function initIndexjs() {
    // Sozlamalar
    const WS_URL = "ws://cafe.geeks-soft.uz/ws/places";
    let socket = null;
    let reconnectAttempts = 0;
    const MAX_RECONNECT_ATTEMPTS = 10;
    const BASE_DELAY_MS = 500; // boshlang'ich kechikish
    let shouldReconnect = true;
    let pingIntervalId = null;
    const PING_INTERVAL_MS = 20000; // serverga ping yuborish (agar kerak bo'lsa)

    // Yordamchi: exponential backoff + jitter
    function getReconnectDelay(attempt) {
        const exp = Math.min(attempt, 8);
        const delay = BASE_DELAY_MS * Math.pow(2, exp);
        const jitter = Math.floor(Math.random() * 300); // 0-300ms tasodifiy
        return delay + jitter;
    }

    // WebSocket yaratish
    function connectWebSocket() {
        socket = new WebSocket(WS_URL);

        socket.addEventListener('open', () => {
            console.log('WebSocket connected');
            reconnectAttempts = 0;

            // Agar server bilan heartbeat kerak bo'lsa, yuborish
            // if (pingIntervalId) clearInterval(pingIntervalId);
            // pingIntervalId = setInterval(() => {
            //   if (socket && socket.readyState === WebSocket.OPEN) {
            //     // oddiy ping xabari; server uni qabul qilib pong qaytarsa yaxshi
            //     socket.send(JSON.stringify({ type: 'ping', time: Date.now() }));
            //   }
            // }, PING_INTERVAL_MS);
        });

        socket.addEventListener('message', (event) => {
            try {
                const data = JSON.parse(event.data);
                // Sizning mavjud xabar logikangiz
                if (data.event === "order_created" || data.event === "order_paid") {
                    window.dispatchEvent(new CustomEvent('reload-places', { detail: data }));
                }
                // serverdan kelgan pongni ham qayta ishlash mumkin
                if (data.type === 'pong') {
                    // console.log('pong', data.time);
                }
            } catch (err) {
                console.warn('Invalid WS message', err);
            }
        });

        socket.addEventListener('close', (ev) => {
            console.warn('WebSocket closed', ev);
            cleanupSocket();
            if (shouldReconnect) scheduleReconnect();
        });

        socket.addEventListener('error', (err) => {
            console.error('WebSocket error', err);
            // error keyin close event kelishi mumkin, shu sababli bu yerda ko'proq hech narsa qilmaymiz
        });
    }

    // Reconnect jadvali
    function scheduleReconnect() {
        reconnectAttempts += 1;
        if (reconnectAttempts > MAX_RECONNECT_ATTEMPTS) {
            console.error('Max reconnect attempts reached');
            return;
        }
        const delay = getReconnectDelay(reconnectAttempts);
        console.log(`Reconnecting in ${delay} ms (attempt ${reconnectAttempts})`);
        setTimeout(() => {
            // Sahifa ko'rinadigan bo'lsa darhol ulanishga harakat qilish
            if (document.visibilityState === 'visible') {
                connectWebSocket();
            } else {
                // agar fon rejimida bo'lsa, visibilitychange eventida ulanishga harakat qilamiz
                const onVisible = () => {
                    document.removeEventListener('visibilitychange', onVisible);
                    connectWebSocket();
                };
                document.addEventListener('visibilitychange', onVisible);
            }
        }, delay);
    }

    // Tozalash
    function cleanupSocket() {
        if (pingIntervalId) {
            clearInterval(pingIntervalId);
            pingIntervalId = null;
        }
        if (!socket) return;
        try {
            socket.close();
        } catch (e) { }
        socket = null;
    }

    // Qo'lda uzishni to'xtatish uchun
    function stopReconnecting() {
        shouldReconnect = false;
        cleanupSocket();
    }

    // Sahifa yopilganda tozalash
    window.addEventListener('beforeunload', () => {
        stopReconnecting();
    });

    // Avvaliga ulanish
    // connectWebSocket();


    let paymentSuccess = localStorage.getItem("paymenSuccess");
    if (paymentSuccess) {
        Toastify({
            text: 'Buyurtma muvaffaqiyatli yopildi!',
            duration: 3000,
            gravity: 'top',
            className: "success",
            position: 'center',
            stopOnFocus: true,
            close: true,
        }).showToast();
        localStorage.removeItem("paymenSuccess");
    }
    // Zal filterlash funksiyasi


    // Sahifa yuklanganda
    document.addEventListener('DOMContentLoaded', function () {
        console.log('Index sahifasi yuklandi');

        // Stol cardlari click eventi
        document.querySelectorAll('.table-card').forEach(card => {
            card.addEventListener('click', function () {
                const tableName = this.querySelector('.card-title').textContent;
                const hallName = this.querySelector('.text-muted').textContent;
                console.log('Stol tanlandi:', tableName, hallName);

                // Bu yerda stol tahrirlash yoki buyurtma qo'shish modal ochiladi
            });
        });

        // Edit/Delete buttonlari click eventi
        document.querySelectorAll('.table-card .btn').forEach(btn => {
            btn.addEventListener('click', function (e) {
                e.stopPropagation();
                const action = this.title;
                const tableName = this.closest('.table-card').querySelector('.card-title').textContent;
                console.log('Amal:', action, 'Stol:', tableName);

                if (action === 'O\'chirish') {
                    if (confirm(`"${tableName}" stolini o'chirishni xohlaysizmi?`)) {
                        console.log('Stol o\'chirildi:', tableName);
                    }
                }
            });
        });
    });




}

function formatPrice(price) {
    if (price === undefined || price === null) {
        return "0";
    }
    if (price === "") {
        return "0";
    }
    return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}


function filterByHall(hallType) {

    // Barcha zal buttonlaridan active class olib tashlash
    document.querySelectorAll('.hall-btn').forEach(btn => {
        btn.classList.remove('active');
    });

    document.querySelectorAll('.hall-places-count').forEach(count => {
        count.classList.remove('bg-success');
        count.classList.add('bg-primary');
    });
    document.querySelectorAll('.hall-btn').forEach(btn => {
        if (btn.dataset.hall == hallType) {
            btn.classList.add('active');

        }
    });
    if (hallType != 'all') {
        document.getElementById(`hall-places-count-${hallType}`).classList.remove('bg-primary');
        document.getElementById(`hall-places-count-${hallType}`).classList.add('bg-success');
    }
    // Stollarni filterlash
    const tableCards = document.querySelectorAll('.card-col');

    tableCards.forEach(card => {

        if (hallType === 'all' || card.dataset.hall == hallType) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';

        }
    });

}

