// Homepage specific JavaScript

document.addEventListener("DOMContentLoaded", () => {
    // Nigerian property data with Naira currency and real locations
    const propertiesData = [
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
        }
    ];

    // Function to render property cards
    function renderPropertyCards(properties) {
        const propertyGrid = document.querySelector(".property-grid");
        if (!propertyGrid) return;

        propertyGrid.innerHTML = properties.map(property => `
            <article class="property-card">
                <img src="${property.image}" alt="${property.estate}" loading="lazy">
                <div class="property-card-content">
                    <div class="property-location">${property.location}</div>
                    <div class="property-details">
                        <div class="property-info">
                            <span>🏠 ${property.rooms} Rooms</span>
                            <span>📐 ${property.size}</span>
                        </div>
                        <div class="property-price">${property.price}</div>
                    </div>
                    <button class="btn btn-primary book-now-btn" data-property-id="${property.id}">Book Now</button>
                </div>
            </article>
        `).join("");

        // Attach event listeners for "Book Now" buttons
        document.querySelectorAll(".book-now-btn").forEach(button => {
            button.addEventListener("click", (event) => {
                const propertyId = event.target.dataset.propertyId;
                window.location.href = `property-detail.html?id=${propertyId}`;
            });
        });
    }

    // Search functionality
    function setupSearch() {
        const searchButton = document.querySelector(".search-now-btn");
        const locationInput = document.getElementById("location");
        const propertyTypeSelect = document.getElementById("property-type");
        const budgetInput = document.getElementById("budget");

        if (searchButton) {
            searchButton.addEventListener("click", () => {
                const location = locationInput.value.toLowerCase();
                const propertyType = propertyTypeSelect.value;
                const budget = parseInt(budgetInput.value) || 0;

                let filteredProperties = propertiesData;

                // Filter by location
                if (location) {
                    filteredProperties = filteredProperties.filter(property =>
                        property.location.toLowerCase().includes(location) ||
                        property.estate.toLowerCase().includes(location)
                    );
                }

                // Filter by budget (simplified logic)
                if (budget > 0) {
                    filteredProperties = filteredProperties.filter(property => {
                        const priceString = property.price.replace(/[₦,]/g, '');
                        const price = parseInt(priceString);
                        return price <= budget;
                    });
                }

                if (filteredProperties.length === 0) {
                    showToast("No properties found matching your criteria");
                } else {
                    showToast(`Found ${filteredProperties.length} properties`);
                    // Redirect to listings page with search parameters
                    const params = new URLSearchParams({
                        location: location,
                        type: propertyType,
                        budget: budget
                    });
                    window.location.href = `listings.html?${params.toString()}`;
                }
            });
        }
    }

    // Initialize homepage
    function initHomepage() {
        // Render first 3 properties as "Popular Homes"
        renderPropertyCards(propertiesData.slice(0, 3));
        setupSearch();
    }

    // Run initialization
    initHomepage();
});

