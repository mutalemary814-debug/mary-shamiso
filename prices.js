  
fetch("https://docs.google.com/spreadsheets/d/e/2PACX-1vSYziffWY_57-t3OyaJFC8V5M2HrFpOqAyzI9mMySqtZ38aNPuTeLNUxK2ttnr2xyYj5Yz4hSZzN1mG/pub?output=csv") // <-- replace with your published CSV link
  .then(res => res.text())
  .then(data => {
    const rows = data.split("\n").slice(1); // skip header
    rows.forEach(row => {
      const cols = row.split(",");
      const name = cols[0].trim();
      const price = cols[2].trim();
      const location = cols[3].trim();

      const product = document.querySelector(`[data-name="${name}"]`);
      if(product){
        // Fill price
        product.querySelector(".price").innerText = "K" + price;

        // Create Google Maps link for location
        const locationLink = document.createElement("a");
        locationLink.href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(location);
        locationLink.target = "_blank";
        locationLink.innerText = location;

        // Add link to product
        const locationContainer = product.querySelector(".location");
        locationContainer.appendChild(locationLink);
      } else {
        console.log("Product not found in HTML:", name);
      }
    });
  })
  .catch(err => console.error("FETCH ERROR:", err));

     