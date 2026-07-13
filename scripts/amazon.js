import {cart} from '../data/cart.js';
import {products} from '../data/products.js';
 
let html = '';

products.forEach((products) => {
  const fullPrice = (products.priceCents).toFixed(2);
  const [rupees, paise] = fullPrice.split('.');

  html += `
  <div class="product-container">
          <div class="product-image-container">
            <img class="product-image"
              src= "${products.image}">
          </div>

          <div class="product-name limit-text-to-2-lines">
            ${products.name}
          </div>

          <div class="product-rating-container">
            <img class="product-rating-stars"
              src= "images/ratings/rating-${(products.rating.stars) * 10}.png">
            <div class="product-rating-count link-primary">
              ${products.rating.count}
            </div>
          </div>

          <div class="product-price">
            <sup style="font-size: 0.6em; top: 2px; margin-right: 1px; position: relative;">₹</sup>${rupees}
            <sup style= "font-weight: 100; font-size: small; margin-left: -2px; position: relative; top: 3px;">${paise}</sup>
          </div>

          <div class="product-quantity-container product-quantity-selector-${products.id}">
            <select>
              <option selected value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5">5</option>
              <option value="6">6</option>
              <option value="7">7</option>
              <option value="8">8</option>
              <option value="9">9</option>
              <option value="10">10</option>
            </select>
          </div>

          <div class="product-spacer"></div>

          <div class="added-to-cart added-to-cart-${products.id}">
            <img src="images/icons/checkmark.png">
            Added
          </div>

          <button class="add-to-cart-button button-primary"
          data-product-id="${products.id}">
            Add to Cart
          </button>
        </div>`
});

document.querySelector('.products-grid').innerHTML = html;
document.querySelectorAll(".add-to-cart-button").forEach((button) => {
  button.addEventListener('click', () => {
    const { productId } = button.dataset;

    const productQuanSelector = document.querySelector(`.product-quantity-selector-${productId}`);
    const productQuantity = Number(productQuanSelector.querySelector('select').value);

    function addedToCart(){
      const addedToCart = document.querySelector(`.added-to-cart-${productId}`);
      addedToCart.classList.add('added-to-cart-transition');

      setTimeout(() => {
        addedToCart.classList.remove('added-to-cart-transition')
      }, 1500);
    }

    function addToCart(){
      let matchingItem;

      cart.forEach((cartItem) => {
        if(productId === cartItem.productId){
          matchingItem = cartItem;
        }
      })

      if(matchingItem){
        matchingItem.quantity += productQuantity;
      }

      else{
        cart.push({
        productId: productId,
        quantity: productQuantity
      })
      }
    }

    addedToCart();
    addToCart();


    let cartQuantity = 0;

    cart.forEach((cartItem) => {
      cartQuantity += cartItem.quantity;
    })


    document.querySelector(".cart-quantity").innerText = cartQuantity;
  })
})

