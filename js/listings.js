// Listings page specific JavaScript

document.addEventListener("DOMContentLoaded", () => {
    // Nigerian property data (extended for more listings)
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

    const listingsGrid = document.getElementById("listings-grid");
    const estateFilter = document.getElementById("estate-filter");
    const typeFilter = document.getElementById("type-filter");
    const priceRange = document.getElementById("price-range");
    const priceDisplay = document.getElementById("price-display");
    const roomsFilter = document.getElementById("rooms-filter");
    const applyFiltersBtn = document.querySelector(".apply-filters");
    const noResultsDiv = document.querySelector(".no-results");

    // Local Storage functions for saved properties
    function getSavedProperties() {
        const saved = localStorage.getItem("savedProperties");
        return saved ? JSON.parse(saved) : [];
    }

    function saveProperties(properties) {
        localStorage.setItem("savedProperties", JSON.stringify(properties));
    }

    function toggleSavedProperty(propertyId) {
        let savedProperties = getSavedProperties();
        const index = savedProperties.indexOf(propertyId);
        if (index > -1) {
            savedProperties.splice(index, 1);
            showToast("Removed from Saved Homes!");
        } else {
            savedProperties.push(propertyId);
            showToast("Added to Saved Homes!");
        }
        saveProperties(savedProperties);
        renderProperties(filterProperties()); // Re-render to update save button state
    }

    // Function to render property cards
    function renderProperties(properties) {
        if (properties.length === 0) {
            listingsGrid.innerHTML = "";
            noResultsDiv.style.display = "block";
            return;
        }
        noResultsDiv.style.display = "none";

        const savedPropertyIds = getSavedProperties();

        listingsGrid.innerHTML = properties.map(property => `
            <article class="property-card">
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
                        <button class="btn btn-secondary save-btn ${savedPropertyIds.includes(property.id) ? 'saved' : ''}" data-property-id="${property.id}">
                            ${savedPropertyIds.includes(property.id) ? 'Saved' : 'Save'}
                        </button>
                    </div>
                </div>
            </article>
        `).join("");

        // Attach event listeners for save buttons
        document.querySelectorAll(".save-btn").forEach(button => {
            button.addEventListener("click", (event) => {
                const propertyId = parseInt(event.target.dataset.propertyId);
                toggleSavedProperty(propertyId);
            });
        });
    }

    // Function to filter properties
    function filterProperties() {
        const selectedEstate = estateFilter.value;
        const selectedType = typeFilter.value;
        const maxPrice = parseInt(priceRange.value);
        const minRooms = parseInt(roomsFilter.value);

        return allPropertiesData.filter(property => {
            const propertyPriceValue = parseInt(property.price.replace(/[₦,/month]/g, ''));

            const matchesEstate = selectedEstate === "all" || property.estate === selectedEstate;
            const matchesType = selectedType === "all" || property.type === selectedType;
            const matchesPrice = propertyPriceValue <= maxPrice;
            const matchesRooms = property.rooms >= minRooms;

            return matchesEstate && matchesType && matchesPrice && matchesRooms;
        });
    }

    // Event listeners for filters
    priceRange.addEventListener("input", () => {
        priceDisplay.textContent = `₦${parseInt(priceRange.value).toLocaleString()}`;
    });

    applyFiltersBtn.addEventListener("click", () => {
        renderProperties(filterProperties());
    });

    // Initial render of all properties
    renderProperties(allPropertiesData);

    // Apply filters from URL parameters if redirected from homepage search
    const urlParams = new URLSearchParams(window.location.search);
    const paramLocation = urlParams.get('location');
    const paramType = urlParams.get('type');
    const paramBudget = urlParams.get('budget');

    if (paramLocation || paramType || paramBudget) {
        // Set filter values from URL params
        if (paramLocation) {
            // Find estate from location param
            const matchingEstate = allPropertiesData.find(p => p.location.toLowerCase().includes(paramLocation.toLowerCase()) || p.estate.toLowerCase().includes(paramLocation.toLowerCase()));
            if (matchingEstate) {
                estateFilter.value = matchingEstate.estate;
            }
        }
        if (paramType) {
            typeFilter.value = paramType;
        }
        if (paramBudget) {
            priceRange.value = paramBudget;
            priceDisplay.textContent = `₦${parseInt(paramBudget).toLocaleString()}`;
        }
        renderProperties(filterProperties());
    }
});

