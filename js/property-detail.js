// Property Detail page specific JavaScript

document.addEventListener("DOMContentLoaded", () => {
    const propertyId = new URLSearchParams(window.location.search).get("id");

    // Dummy data for properties (should ideally come from a central data source)
    const allPropertiesData = [
        {
            id: 1,
            images: ["images/property1.jpg", "images/property5.jpg", "images/property7.jpg"],
            price: "₦220,000,000",
            estate: "Banana Island Estate",
            location: "Ikoyi, Lagos",
            rooms: 4,
            size: "450 sqm",
            type: "sale",
            amenities: ["Swimming Pool", "Gym", "24/7 Security", "Garden", "Parking", "Modern Kitchen"],
            documents: [
                { name: "Title Deed", file: "documents/title-deed.pdf" },
                { name: "Building Plan", file: "documents/building-plan.pdf" }
            ]
        },
        {
            id: 2,
            images: ["images/property2.jpg", "images/property6.jpg", "images/property8.jpg"],
            price: "₦350,000/month",
            estate: "Parkview Estate",
            location: "Ikoyi, Lagos",
            rooms: 3,
            size: "300 sqm",
            type: "rent",
            amenities: ["Gym", "Balcony", "Parking", "En-suite Bathrooms"],
            documents: [
                { name: "Lease Agreement", file: "documents/lease-agreement.pdf" }
            ]
        },
        {
            id: 3,
            images: ["images/property3.jpg", "images/property1.jpg", "images/property4.jpg"],
            price: "₦95,000,000",
            estate: "Eko Atlantic",
            location: "Victoria Island, Lagos",
            rooms: 5,
            size: "600 sqm",
            type: "sale",
            amenities: ["Ocean View", "Smart Home Tech", "Private Beach Access", "Gym", "Parking"],
            documents: [
                { name: "Certificate of Occupancy", file: "documents/c-of-o.pdf" }
            ]
        },
        {
            id: 4,
            images: ["images/property4.jpg", "images/property2.jpg", "images/property3.jpg"],
            price: "₦280,000/month",
            estate: "Lekki Gardens",
            location: "Lekki, Lagos",
            rooms: 2,
            size: "200 sqm",
            type: "rent",
            amenities: ["Swimming Pool", "24/7 Security", "Parking"],
            documents: [
                { name: "Lease Agreement", file: "documents/lease-agreement.pdf" }
            ]
        },
        {
            id: 5,
            images: ["images/property5.jpg", "images/property7.jpg", "images/property1.jpg"],
            price: "₦150,000,000",
            estate: "Osapa London",
            location: "Lekki, Lagos",
            rooms: 4,
            size: "500 sqm",
            type: "sale",
            amenities: ["Gym", "Garden", "Parking", "Modern Kitchen", "Study Room"],
            documents: [
                { name: "Title Deed", file: "documents/title-deed.pdf" }
            ]
        },
        {
            id: 6,
            images: ["images/property6.jpg", "images/property8.jpg", "images/property2.jpg"],
            price: "₦420,000/month",
            estate: "Chevron Estate",
            location: "Lekki, Lagos",
            rooms: 3,
            size: "350 sqm",
            type: "rent",
            amenities: ["Swimming Pool", "24/7 Security", "Parking", "Balcony"],
            documents: [
                { name: "Lease Agreement", file: "documents/lease-agreement.pdf" }
            ]
        },
        {
            id: 7,
            images: ["images/property7.jpg", "images/property1.jpg", "images/property5.jpg"],
            price: "₦210,000,000",
            estate: "Pinnock Beach Estate",
            location: "Lekki, Lagos",
            rooms: 6,
            size: "700 sqm",
            type: "sale",
            amenities: ["Private Jetty", "Swimming Pool", "Gym", "Cinema Room", "Smart Home Tech"],
            documents: [
                { name: "Title Deed", file: "documents/title-deed.pdf" },
                { name: "Survey Plan", file: "documents/survey-plan.pdf" }
            ]
        },
        {
            id: 8,
            images: ["images/property8.jpg", "images/property2.jpg", "images/property6.jpg"],
            price: "₦180,000/month",
            estate: "Magodo Brooks Estate",
            location: "Magodo, Lagos",
            rooms: 3,
            size: "280 sqm",
            type: "rent",
            amenities: ["Gym", "Garden", "Parking", "Playground"],
            documents: [
                { name: "Lease Agreement", file: "documents/lease-agreement.pdf" }
            ]
        }
    ];

    const property = allPropertiesData.find(p => p.id == propertyId);

    if (!property) {
        // Handle property not found (e.g., redirect to 404 or listings page)
        window.location.href = "listings.html";
        return;
    }

    // Populate property details
    document.getElementById("property-estate").textContent = property.estate;
    document.getElementById("property-location").textContent = property.location;
    document.getElementById("property-price").textContent = property.price;
    document.getElementById("property-rooms").textContent = property.rooms;
    document.getElementById("property-size").textContent = property.size;

    // Photo Carousel
    const carouselInner = document.getElementById("carousel-inner");
    const carouselPrevBtn = document.getElementById("carousel-prev");
    const carouselNextBtn = document.getElementById("carousel-next");
    let currentImageIndex = 0;

    function renderCarouselImages() {
        carouselInner.innerHTML = property.images.map(imgSrc => `
            <img src="${imgSrc}" alt="Property Image" loading="lazy">
        `).join("");
        updateCarousel();
    }

    function updateCarousel() {
        const imageWidth = carouselInner.children[0].clientWidth;
        carouselInner.style.transform = `translateX(${-currentImageIndex * imageWidth}px)`;
    }

    carouselPrevBtn.addEventListener("click", () => {
        currentImageIndex = (currentImageIndex - 1 + property.images.length) % property.images.length;
        updateCarousel();
    });

    carouselNextBtn.addEventListener("click", () => {
        currentImageIndex = (currentImageIndex + 1) % property.images.length;
        updateCarousel();
    });

    // Update carousel on window resize
    window.addEventListener("resize", updateCarousel);

    // Amenities
    const amenitiesList = document.getElementById("amenities-list");
    amenitiesList.innerHTML = property.amenities.map(amenity => `
        <li>${amenity}</li>
    `).join("");

    // Legal Documents
    const legalDocumentsDiv = document.getElementById("legal-documents");
    legalDocumentsDiv.innerHTML = property.documents.map(doc => `
        <div class="document-item">
            <div class="document-info">
                <h4>${doc.name}</h4>
                <p>File Type: PDF</p>
            </div>
            <div class="document-actions">
                <a href="${doc.file}" target="_blank" class="btn btn-secondary">Preview</a>
                <a href="${doc.file}" download class="btn btn-primary">Download</a>
            </div>
        </div>
    `).join("");

    // Chat UI (fake interaction)
    const chatMessages = document.getElementById("chat-messages");
    const chatTextInput = document.getElementById("chat-text-input");
    const chatSendBtn = document.getElementById("chat-send-btn");

    chatSendBtn.addEventListener("click", () => {
        const userMessage = chatTextInput.value.trim();
        if (userMessage) {
            const userMessageDiv = document.createElement("div");
            userMessageDiv.classList.add("message", "user");
            userMessageDiv.textContent = userMessage;
            chatMessages.appendChild(userMessageDiv);
            chatTextInput.value = "";
            chatMessages.scrollTop = chatMessages.scrollHeight; // Scroll to bottom

            // Simulate agent response
            setTimeout(() => {
                const agentResponseDiv = document.createElement("div");
                agentResponseDiv.classList.add("message", "agent");
                agentResponseDiv.textContent = "Thank you for your message! An agent will get back to you shortly.";
                chatMessages.appendChild(agentResponseDiv);
                chatMessages.scrollTop = chatMessages.scrollHeight; // Scroll to bottom
            }, 1000);
        }
    });

    chatTextInput.addEventListener("keypress", (event) => {
        if (event.key === "Enter") {
            chatSendBtn.click();
        }
    });

    // Similar Homes
    const similarHomesGrid = document.getElementById("similar-homes-grid");
    const similarProperties = allPropertiesData.filter(p => p.estate === property.estate && p.id !== property.id).slice(0, 3); // Get up to 3 similar properties from the same estate

    if (similarProperties.length > 0) {
        similarHomesGrid.innerHTML = similarProperties.map(simProperty => `
            <article class="property-card">
                <img src="${simProperty.image}" alt="${simProperty.estate}" loading="lazy">
                <div class="property-card-content">
                    <h3>${simProperty.estate}</h3>
                    <p class="property-location">${simProperty.location}</p>
                    <p class="property-price">${simProperty.price}</p>
                    <a href="property-detail.html?id=${simProperty.id}" class="btn btn-primary">View Details</a>
                </div>
            </article>
        `).join("");
    } else {
        similarHomesGrid.innerHTML = "<p style=\"text-align: center; color: var(--text-light);\">No similar homes found at this time.</p>";
    }

    // Initial render of carousel images
    renderCarouselImages();
});

