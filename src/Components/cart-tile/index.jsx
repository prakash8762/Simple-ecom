import React from 'react'
import { useDispatch } from 'react-redux'
import { removeFromCart } from '../../Store/slices/cart-slice'

const CartTile = ({ cartItem }) => {

    let dispatch=useDispatch()

    let handleRemoveFromCart=()=>{
        dispatch(removeFromCart(cartItem.id))
    }
    return (
        <div>
            <div className='flex items-center p-5 justify-between bg-blue-300 mt-2 mb-2 rounded-2xl'>
                <div className='flex p-3'>
                    <img src={cartItem?.images[0]} className='h-28 rounded-lg' alt={cartItem?.title} />
                    <div className='ml-10 self-start space-y-5'>
                        <h1 className='text-xl text-white font-bold'>{cartItem?.title}</h1>
                        <p className='text-white font-extrabold'>{cartItem?.price}</p>
                    </div>
                </div>
                <div>
                    <button onClick={handleRemoveFromCart}
                     className='bg-red-300 text-white border-2 font-bold rounded-lg p-4 cursor-pointer hover:bg-amber-400 ' >
                        Remove from Cart

                        </button>
                </div>
            </div>
        </div>
    )
}

export default CartTile