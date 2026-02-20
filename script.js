let flights = JSON.parse(localStorage.getItem("flights")) || [];

function renderFlights() {
    const table = document.getElementById("flightTable");
    table.innerHTML = "";

    flights.forEach((flight, index) => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${flight.flightNo}</td>
            <td>${flight.from}</td>
            <td>${flight.to}</td>
            <td>${flight.date}</td>
            <td>${flight.time}</td>
            <td>${flight.status}</td>
        `;

        table.appendChild(row);
    });
}

function addFlight() {
    const flight = {
        flightNo: document.getElementById("flightNo").value,
        from: document.getElementById("from").value,
        to: document.getElementById("to").value,
        date: document.getElementById("date").value,
        time: document.getElementById("time").value,
        status: document.getElementById("status").value
    };

    flights.push(flight);

    localStorage.setItem("flights", JSON.stringify(flights));

    renderFlights();

    document.querySelectorAll("input").forEach(input => input.value = "");
}

renderFlights();