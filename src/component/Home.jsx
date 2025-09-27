import React from 'react';
import styles from '../css/home.module.css';
import carImage from "C:/Users/ajitt/Downloads/Mercedes-Benz Cabriolet on White Backdrop.png";
import { useGSAP } from '@gsap/react';
import gsap from "gsap";

function Home() {

   useGSAP(()=>{
       const t = gsap.timeline();
        t.from(".hero-title",{
           x:500,
           opacity:0,
           stagger:0.1,
           ease:"power3.out"
       })
       t.from(".hero-text",{
           x:-500,
           opacity:0,
           ease:"power3.out"
       })
     
       
       
   })

   useGSAP(()=>{
       const t1 = gsap.timeline();
        // t1.from(".one",{
        //   x:500,
        //   opacity:0,
        //   stagger:0.1
        // })
        // t1.from(".card1",{
        //   x:500,
        //   opacity:0,
        //   // stagger:0.1
        // })
        // t1.from(".card2",{
        //   y:500,
        //   opacity:0,
        //   stagger:0.1
        // })
        // t1.from(".card3",{
        //   x:-500,
        //   opacity:0,
        //   stagger:0.1
        // })

      
   })

   let text1 = "Luxury Cars";
   let text2 = "Luxury Cars";
   let image = "🚗";
   let v = 1;

   let text5 = "Full Insurance";
   let text6 = "Comprehensive coverage for your peace of mind";
   let image3 = "🛡️";
   let v1 = 2

   let text3 = "Flexible Payment";
   let text4 = "Multiple payment options available";
   let image2 = "💳";
   let v2 = 3;

   let arr = [text1,text2,image];
   let arr2 = [text3,text4,image2];
   let arr3 = [text5,text6,image3];
   
  return (
    <div>
      <div className={`${styles.homeContainer} home-container`}>
        <div className={styles.left}>
          <div className={styles.rap}>
            <div className={styles.heroContent}>
              <h1 className='hero-title'>Experience Luxury on Wheels</h1>
              <p className='hero-text'>Rent the most exclusive luxury cars for your next journey</p>
            </div>
            <div className={styles.rap2}>
              <button className='hero-button'>explore</button>
            </div>
          </div>
        </div>
        <div className={styles.right}>
          <img src={carImage} alt="Luxury Car" className={styles.carImage} />
        </div>
      </div>
      <div className={`${styles.buttom} buttom`}>
          <div className={`${styles.one} one`}>
                <h1> Why Choose Us</h1>
          </div>
          <div className={`${styles.two} two`}>
              <Card image={image} text1={text1}  text2={text2} v={v++}/>
              <Card image={image2} text1={text3}  text2={text4} v={v++}/>
              <Card image={image3} text1={text5}  text2={text6} v={v}/>
          </div>
      </div>
    </div>
  )
}

export default Home;


export function Card({image,text1,text2,v}) {
  console.log(v)
  return(
    <div className={`${styles.card} ${"card"+v}`}>
        <div className={`${styles.image} image`}>{image}</div>
        <h1>{text1}</h1>
        <p>{text2}</p>
    </div>
  )
}