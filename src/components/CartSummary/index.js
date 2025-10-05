import CartContext from '../../context/CartContext'

import './index.css'

const CartSummary = () => (
  <CartContext.Consumer>
    {value => {
      const {cartList} = value
      const totalPrice = cartList.reduce(
        (acc, each) => acc + each.quantity * each.price,
        0,
      )
      const itemsCount = cartList.length

      return (
        <div className="cart-summary-container">
          <h1 className="order-heading">
            Order Total: <span className="total-price">{totalPrice}</span>
          </h1>
          <p className="items-count">{itemsCount} items in cart</p>
          <button type="button" className="checkout-button">
            Checkout
          </button>
        </div>
      )
    }}
  </CartContext.Consumer>
)

export default CartSummary
