import React from 'react'
import swiggy from '../images/swiggy.webp'
import zomato from '../images/zomato.webp'
import kfc from '../images/kfc_png.webp'

function Hero() {
  return (
   <div className='hero'>
    <div className='left'>
      <div className='title'>KFC FOOD IS  VERY  TASTY.</div>
      <p>KFC (Kentucky Fried Chicken) is a popular fast-food restaurant known worldwide for its crispy .
         flavorful fried chicken.It was founded by Colonel Harland Sanders and is famous for its secret .
         blend of 11 herbs and spices, which gives the chicken its unique taste. KFC offers a variety .
         items such as fried chicken, burgers, wraps, fries, and soft drinks, making it a favorite choice .
         for people of all ages. With , KFC has become a well-known brand in the global fast-food industry.</p>
<a href="https://online.kfc.co.in/"><button className='login'>ORDER NOW</button></a>
<a href="https://en.wikipedia.org/wiki/KFC"><button className='login'> ABOUT KFC</button></a>
<div className='social'>
  <span className='social-1'>Also Available On</span>
  <div className='social-icons'>
   <a href="https://www.swiggy.com/city/hyderabad/kfc"> <img  className="swiggy "src={swiggy} alt="" /></a>
   <a href="https://www.zomato.com/hyderabad/restaurants/kfc"> <img src={zomato} alt="" /></a>
  </div>
  
</div>
    </div>
    <div className='right'>
      <img src={kfc} alt="" />
    </div>
   </div>
  )
}

export default Hero