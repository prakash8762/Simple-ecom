import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { addToCart, removeFromCart } from '../../Store/slices/cart-slice';

const ProductTile = (product) => {
    // console.log(product);

    let dispatch = useDispatch()

    let { cart } = useSelector(state => state)

    let handleRemoveFromCart = () => {
        console.log('removed');
        dispatch(removeFromCart(product.product.id))
    }


    let handleAddToCart = () => {
        dispatch(addToCart(product.product))
    }

    return (
        <div>
            <div className="group flex flex-col items-center border-2 border-red-900 gap-3 p-4 h-[360px] mt-10 ml-5 rounded-2xl 
                bg-emerald-100">
                <div className='h-[180px]'>
                    <img
                        className='object-cover h-full w-full'
                        src={product.product?.images[0]}
                        alt={product.product?.title}

                    />
                </div>
                <div>
                    <h1 className='w-40 truncate mt-3 text-gray-700 font-bold text-lg'>{product.product.title}</h1>
                </div>

                <div className='flex items-center justify-center w-full mt-5'>
                    <button onClick={cart.some(item => item.id === product.product.id) ? handleRemoveFromCart : handleAddToCart}
                     className='bg-red-950 text-white border-2 font-bold rounded-lg p-4 cursor-pointer' >
                        {
                            cart.some(item => item.id === product.product.id) ? 'Remove from cart' : 'Add to Cart'
                        }

                        </button>
                </div>
            </div>
        </div>
    )
}

export default ProductTile