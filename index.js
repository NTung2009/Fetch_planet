const API = "https://handlers.education.launchcode.org/static/planets.json"; 
window.addEventListener("load", function() {
    const button = document.getElementById("fetchButton");
    const container = document.getElementById("planet-container");
                
    let planets = [];
    let index = 0;

    fetch(API)
        .then(function(response) {
            return response.json();
        })
        .then(function(data) {
            planets = data;
        })
        .catch(function(error) {
            console.error("Lỗi khi fetch dữ liệu:", error);
        });

    button.addEventListener("click", function() {
        if (planets.length === 0) {
            container.innerHTML = "<p>Đang tải dữ liệu, vui lòng đợi...</p>";
            return;
        }

        let planet = planets[index];

        container.innerHTML = `
            <h2>${planet.name}</h2>
            <p><strong>Đường kính:</strong> ${planet.diameter}</p>
            <p><strong>Khoảng cách:</strong> ${planet.distance}</p>
            <p><strong>Ngôi sao:</strong> ${planet.star}</p>
            <p><strong>Số lượng mặt trăng:</strong> ${planet.moons}</p>
            <img src="${planet.image}" alt="${planet.name}">
        `;
        index = (index + 1) % planets.length;
    });
}); 