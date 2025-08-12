// Saved Homes page specific JavaScript

document.addEventListener("DOMContentLoaded", () => {
    const savedHomesGrid = document.getElementById("saved-homes-grid");
    const emptyState = document.getElementById("empty-state");

    // Dummy data for all properties (same as listings page)
    const allPropertiesData = [
        {
            id: 1,
            image: "images/property1.jpg",
            price: "₦120,000,000",
            estate: "Banana Island Estate",
            location: "Ikoyi, Lagos",
            rooms: 4,
            size: "450 sqm",
            type: "sale"
        },
        {
            id: 2,
            image: "images/property2.jpg",
            price: "₦350,000/month",
            estate: "Parkview Estate",
            location: "Ikoyi, Lagos",
            rooms: 3,
            size: "300 sqm",
            type: "rent"
        },
        {
            id: 3,
            image: "images/property3.jpg",
            price: "₦95,000,000",
            estate: "Eko Atlantic",
            location: "Victoria Island, Lagos",
            rooms: 5,
            size: "600 sqm",
            type: "sale"
        },
        {
            id: 4,
            image: "images/property4.jpg",
            price: "₦280,000/month",
            estate: "Lekki Gardens",
            location: "Lekki, Lagos",
            rooms: 2,
            size: "200 sqm",
            type: "rent"
        },
        {
            id: 5,
            image: "images/property5.jpg",
            price: "₦150,000,000",
            estate: "Osapa London",
            location: "Lekki, Lagos",
            rooms: 4,
            size: "500 sqm",
            type: "sale"
        },
        {
            id: 6,
            image: "images/property6.jpg",
            price: "₦420,000/month",
            estate: "Chevron Estate",
            location: "Lekki, Lagos",
            rooms: 3,
            size: "350 sqm",
            type: "rent"
        },
        {
            id: 7,
            image: "images/property7.jpg",
            price: "₦210,000,000",
            estate: "Pinnock Beach Estate",
            location: "Lekki, Lagos",
            rooms: 6,
            size: "700 sqm",
            type: "sale"
        },
        {
            id: 8,
            image: "images/property8.jpg",
            price: "₦180,000/month",
            estate: "Magodo Brooks Estate",
            location: "Magodo, Lagos",
            rooms: 3,
            size: "280 sqm",
            type: "rent"
        }
    ];

    // Local Storage functions
    function getSavedProperties() {
        const saved = localStorage.getItem("savedProperties");
        return saved ? JSON.parse(saved) : [];
    }

    function saveProperties(properties) {
        localStorage.setItem("savedProperties", JSON.stringify(properties));
    }

    function removeSavedProperty(propertyId) {
        let savedProperties = getSavedProperties();
        const index = savedProperties.indexOf(parseInt(propertyId));
        if (index > -1) {
            savedProperties.splice(index, 1);
            saveProperties(savedProperties);
            showToast("Removed from Saved Homes!");
            renderSavedHomes(); // Re-render the saved homes
        }
    }

    // Function to render saved homes
    function renderSavedHomes() {
        const savedPropertyIds = getSavedProperties();
        const savedProperties = allPropertiesData.filter(property => 
            savedPropertyIds.includes(property.id)
        );

        if (savedProperties.length === 0) {
            savedHomesGrid.innerHTML = "";
            emptyState.style.display = "block";
            emptyState.innerHTML = `
                <h2>No Saved Homes Yet</h2>
                <p>Start exploring our listings and save your favorite properties!</p>
                <a href="listings.html" class="btn btn-primary">Browse Listings</a>
            `;
        } else {
            savedHomesGrid.style.display = "grid";
            emptyState.style.display = "none";

            savedHomesGrid.innerHTML = savedProperties.map(property => `
                <article class="property-card">
                    <button class="remove-btn" data-property-id="${property.id}">✕</button>
                    <img src="${property.image}" alt="${property.estate}" loading="lazy">
                    <div class="property-card-content">
                        <div class="property-location">${property.location}</div>
                        <div class="property-estate">${property.estate}</div>
                        <div class="property-details">
                            <div class="property-info">
                                <span>🏠 ${property.rooms} Rooms</span>
                                <span>📐 ${property.size}</span>
                            </div>
                            <div class="property-price">${property.price}</div>
                        </div>
                        <div class="property-actions">
                            <a href="property-detail.html?id=${property.id}" class="btn btn-primary view-details-btn">View Details</a>
                        </div>
                    </div>
                </article>
            `).join("");

            // Attach event listeners for remove buttons
            document.querySelectorAll(".remove-btn").forEach(button => {
                button.addEventListener("click", (event) => {
                    const propertyId = event.target.dataset.propertyId;
                    removeSavedProperty(propertyId);
                });
            });
        }
    }

    // Initial render
    renderSavedHomes();
});

