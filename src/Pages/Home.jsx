import React, { useEffect, useState } from 'react'
import { Circles, CirclesWithBar, Grid } from 'react-loader-spinner'
import ProductTile from '../Components/Product-tile/Index'

// import { data } from 'react-router-dom'

const Home = () => {
  let [products, setProducts] = useState([])
  let [loading, setLoading] = useState(false)

  let fetchListOfProduct = async () => {
    setLoading(true)


    let res = await fetch('https://dummyjson.com/products')
    let data = await res.json()
    // console.log(data);


    if (data) {

      setLoading(false)
      setProducts(data.products)
    }

  }

  useEffect(() => {
    fetchListOfProduct()
  }, [])
  return (
    <div className='border-1 '  style={{ backgroundImage: `url('/src/assets/bol.jpeg ')` ,backgroundPosition: 'center', backgroundSize: 'cover',  overflowY: 'auto',backgroundAttachment: 'fixed' ,width: '100vw',height: '100vh' }}>
      {
        loading ? (
          <div className='min-h-screen w-full flex justify-center items-center'>
            <CirclesWithBar height={120} width={120} color='rgb(127,69,127)' visible={true}>

            </CirclesWithBar>
          </div>
        )
          :
          <div className='min-h-[80vh] grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 space-x-5 space-y-10 max-w-6xl mx-auto p-3'>
            {
              products && products.length ?
                products.map((prodductItem )=>( <ProductTile product={prodductItem}></ProductTile>))
                : null
            }
          </div>

      }
    </div>
  )
}

export default Home