const apiUrl = "http://localhost:5000";

// Load all cars when page opens
async function loadCars() {
  const res = await fetch(`${apiUrl}/cars`);
  const data = await res.json();

  let rows = '';
  data.forEach(car => {
    rows += `
      <tr>
        <td>${car.id}</td>
        <td>${car.model}</td>
        <td>${car.brand}</td>
        <td>${car.year}</td>
        <td>${car.rent_per_day}</td>
        <td>${car.status}</td>
        <td><button onclick="deleteCar(${car.id})">Delete</button></td>
      </tr>
    `;
  });
  document.getElementById('cars').innerHTML = rows;
}

// Add a new car
async function addCar() {
  const model = document.getElementById('model').value;
  const brand = document.getElementById('brand').value;
  const year = document.getElementById('year').value;
  const rent = document.getElementById('rent').value;

  if (!model || !brand || !year || !rent) {
    alert("Please fill all fields!");
    return;
  }

  await fetch(`${apiUrl}/cars`, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({ model, brand, year, rent_per_day: rent })
  });

  alert("✅ Car added successfully!");
  loadCars();
}

// Delete a car
async function deleteCar(id) {
  await fetch(`${apiUrl}/cars/${id}`, { method: 'DELETE' });
  alert("❌ Car deleted!");
  loadCars();
}

// Load cars on page load
loadCars();
