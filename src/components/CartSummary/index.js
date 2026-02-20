import CartContext from '../../context/CartContext'
import './index.css'

const CartSummary = () => (
  <CartContext.Consumer>
    {value => {
      const {cartList} = value

      const totalPrice = cartList.reduce(
        (acc, item) => acc + item.price * item.quantity,
        0,
      )

      return (
        <div className="cart-summary">
          <h1>Order Total: Rs {totalPrice}/-</h1>
          <p>{cartList.length} items in cart</p>
        </div>
      )
    }}
  </CartContext.Consumer>
)

export default CartSummary
