import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import CartTile from '../Components/cart-tile'

const Cart = () => {
  let [total, setTotal] = useState(0)


  let { cart } = useSelector(state => state)

  useEffect(() => {
    setTotal(cart.reduce((acc, curr) => acc + curr.price, 0))
  }, [cart])
  console.log(cart, total);



  return (
    <div className='flex justify-center'>

      {
        cart && cart.length ? (
          <>
            <div className='min-h-[80vh] grid md:grid-cols-2 max-w-6xl mx-auto'>
              <div className='flex flex-col justify-center items-center p-3'>
                {
                  cart.map((cartItem => <CartTile cartItem={cartItem}></CartTile>))
                }
              </div>
            </div>


            <div className='w-[400px]'>
              <div className='flex flex-col justify-center items-end p-5 space-y-5 mt-14'>
                <h1 className='font-bold text-lg text-red-800'>Your Cart Summary</h1>
                <p>
                  <span className='text-gray-800 font-bold'>
                    Total Items
                  </span>
                  <span>
                    :{cart.length}
                  </span>
                </p>
                <p>
                  <span className='text-gray-800 font-bold'>
                    Total Amount
                  </span>
                  <span>
                    :{total+"$"}
                  </span>
                </p>
              </div>
            </div>

          </>
        )
          :
          (
            <div className='min-h-[80vh] flex flex-col items-center justify-center'>
              <h1 className='text-gray-800 font-bold text-2xl mb-2'>Your Cart is Empty</h1>
              <Link to="/">
                <button className='bg-red-950 text-white border-2 font-bold rounded-lg p-4 cursor-pointer'>Shop Now</button>
              </Link>
            </div>
          )}
    </div>
  )
}

export default Cart