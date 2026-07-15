const Customer = {
  state: {
    search: "",
    category: "All",
    selectedPackageId: null
  },

  render() {
    const view = document.getElementById("customerView");
    view.innerHTML = `
      <div class="hero">
        <h2>Where to next?</h2>
        <p>Browse tourism packages, check itineraries, and book your trip in minutes.</p>
        <div class="search-row">
          <input id="searchInput" type="text" placeholder="Search destination or package" value="${this.state.search}">
          <select id="categorySelect">
            ${categories.map(c => `<option ${this.state.category === c ? "selected" : ""}>${c}</option>`).join("")}
          </select>
        </div>
      </div>

      <h2 class="section-title">Tour Packages</h2>
      <div class="grid" id="packageGrid"></div>
    `;

    this.bind();
    this.renderPackages();
  },

  bind() {
    document.getElementById("searchInput").addEventListener("input", e => {
      this.state.search = e.target.value;
      this.renderPackages();
    });

    document.getElementById("categorySelect").addEventListener("change", e => {
      this.state.category = e.target.value;
      this.renderPackages();
    });
  },

  filteredPackages() {
    const q = this.state.search.toLowerCase();
    return packages.filter(p => {
      const matchesCategory = this.state.category === "All" || p.category === this.state.category;
      const matchesSearch = p.name.toLowerCase().includes(q) || p.destination.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  },

  renderPackages() {
    const grid = document.getElementById("packageGrid");
    const items = this.filteredPackages();

    grid.innerHTML = items.map(pkg => `
      <div class="card">
        <h3>${pkg.name}</h3>
        <div class="meta">${pkg.destination} · ${pkg.days} days · ${pkg.category}</div>
        <p>${pkg.blurb}</p>
        <div class="price">৳${pkg.price}</div>
        <p>Rating: ${pkg.rating} | Seats left: ${pkg.seats}</p>
        <button class="btn btn-primary" data-package-id="${pkg.id}" id="view-${pkg.id}">View details</button>
      </div>
    `).join("");

    items.forEach(pkg => {
      document.getElementById(`view-${pkg.id}`).addEventListener("click", () => {
        this.state.selectedPackageId = pkg.id;
        this.openModal(pkg);
      });
    });
  },

  openModal(pkg) {
    const root = document.getElementById("modalRoot");
    root.innerHTML = `
      <div class="modal-overlay" id="modalOverlay">
        <div class="modal">
          <h2>${pkg.name}</h2>
          <p><strong>Destination:</strong> ${pkg.destination}</p>
          <p><strong>Duration:</strong> ${pkg.days} days</p>
          <p><strong>Price:</strong> ৳${pkg.price}</p>
          <p>${pkg.blurb}</p>
          <h4>Itinerary</h4>
          <ul>${pkg.itinerary.map(i => `<li>${i}</li>`).join("")}</ul>

          <div class="search-row">
            <input class="form-field" id="bookName" placeholder="Full name">
            <input class="form-field" id="bookEmail" placeholder="Email address">
            <input class="form-field" id="bookDate" type="date">
            <input class="form-field" id="bookTravelers" type="number" min="1" value="1" placeholder="Travelers">
          </div>

          <div style="margin-top: 16px; display:flex; gap:10px; flex-wrap:wrap;">
            <button class="btn btn-coral" id="confirmBooking">Confirm booking</button>
            <button class="btn btn-outline" id="closeModal">Close</button>
          </div>
        </div>
      </div>
    `;

    document.getElementById("closeModal").onclick = () => root.innerHTML = "";
    document.getElementById("modalOverlay").onclick = e => {
      if (e.target.id === "modalOverlay") root.innerHTML = "";
    };

    document.getElementById("confirmBooking").onclick = () => {
      const name = document.getElementById("bookName").value.trim();
      const email = document.getElementById("bookEmail").value.trim();
      const date = document.getElementById("bookDate").value;
      const travelers = Number(document.getElementById("bookTravelers").value || 1);

      if (!name || !email || !date) return alert("Please fill all booking fields.");

      bookings.push({
        id: "b" + Date.now(),
        packageId: pkg.id,
        name,
        email,
        travelers,
        date,
        status: "Pending",
        code: null
      });

      Storage.save();
      root.innerHTML = "";
      showToast("Booking request submitted.");
    };
  }
};