document.addEventListener('DOMContentLoaded', () => {
    const productGrid = document.getElementById('product-grid');
    const loadingMessage = document.getElementById('loading');

    fetch('/api/products')
        .then(response => {
            if (!response.ok) {
                throw new Error('Server returned an error');
            }
            return response.json();
        })
        .then(products => {
            loadingMessage.style.display = 'none';
            
            products.forEach(product => {
                const devNode = document.createElement('div');
                devNode.className = 'product-card';

                devNode.innerHTML = `
                    <img src="${product.image}" alt="${product.name}" class="product-image">
                    <div class="product-details">
                        <h2 class="product-name">${product.name}</h2>
                        <!-- Format the price to always show 2 decimal places -->
                        <div class="product-price">Rs. ${product.price.toFixed(2)}</div>
                    </div>
                `;

                productGrid.appendChild(devNode);
            });
        })
        .catch(error => {
            console.error('There was a problem fetching the products:', error);
            loadingMessage.innerHTML = 'Oops! Failed to load products. Make sure your server is running.';
            loadingMessage.style.color = 'red';
        });
});
