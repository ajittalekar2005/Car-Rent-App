import React from 'react';
import seaterIcon from '../carIcon/seater.jpeg';
import typeIcon from '../carIcon/type.jpeg';
import dieselIcon from '../carIcon/diesel.jpeg';
import locationIcon from '../carIcon/location.jpeg';
import img from "../images/image2.jpg";
import styles from "../css/car.module.css"
function Car() {
  // const image = "D:\\car-rent\\src\\images\\image2.png";
  const available = "Available";
  const carName = "Toyota Camry";
  const personal = "suv";
  const personal2 = "300";
  const seater = "5 seater";
  const type = "Semi-Automatic";
  const fuelType = "Diesel";
  const location = "New York";

  const carContent = {
    image: img,
    available: available,
    carName: carName,
    personal: personal,
    personal2: personal2,
    seater: seater,
    type: type,
    fuelType: fuelType,
    location: location
  }

  return (
    <div className={styles.container}>
      <div className={styles.heroContent}>
        <h1>Featured Vehicles</h1>
        <p>Explore our selection of premium vehicles available for your next adventure.</p>
      </div>
      <div className={styles.carCollection}>
       
          <CarCard
            
            image={carContent.image}
            available={carContent.available}
            carName={carContent.carName}
            personal={carContent.personal}
            personal2={carContent.personal2}
            seater={carContent.seater}
            type={carContent.type}
            fuelType={carContent.fuelType}
            location={carContent.location}
          />
           <CarCard
            
            image={carContent.image}
            available={carContent.available}
            carName={carContent.carName}
            personal={carContent.personal}
            personal2={carContent.personal2}
            seater={carContent.seater}
            type={carContent.type}
            fuelType={carContent.fuelType}
            location={carContent.location}
          />
           <CarCard
            
            image={carContent.image}
            available={carContent.available}
            carName={carContent.carName}
            personal={carContent.personal}
            personal2={carContent.personal2}
            seater={carContent.seater}
            type={carContent.type}
            fuelType={carContent.fuelType}
            location={carContent.location}
          />
           <CarCard
            
            image={carContent.image}
            available={carContent.available}
            carName={carContent.carName}
            personal={carContent.personal}
            personal2={carContent.personal2}
            seater={carContent.seater}
            type={carContent.type}
            fuelType={carContent.fuelType}
            location={carContent.location}
          />
           <CarCard
            
            image={carContent.image}
            available={carContent.available}
            carName={carContent.carName}
            personal={carContent.personal}
            personal2={carContent.personal2}
            seater={carContent.seater}
            type={carContent.type}
            fuelType={carContent.fuelType}
            location={carContent.location}
          />
           <CarCard
            
            image={carContent.image}
            available={carContent.available}
            carName={carContent.carName}
            personal={carContent.personal}
            personal2={carContent.personal2}
            seater={carContent.seater}
            type={carContent.type}
            fuelType={carContent.fuelType}
            location={carContent.location}
          />
           <CarCard
            
            image={carContent.image}
            available={carContent.available}
            carName={carContent.carName}
            personal={carContent.personal}
            personal2={carContent.personal2}
            seater={carContent.seater}
            type={carContent.type}
            fuelType={carContent.fuelType}
            location={carContent.location}
          />
           <CarCard
            
            image={carContent.image}
            available={carContent.available}
            carName={carContent.carName}
            personal={carContent.personal}
            personal2={carContent.personal2}
            seater={carContent.seater}
            type={carContent.type}
            fuelType={carContent.fuelType}
            location={carContent.location}
          />
           <CarCard
            
            image={carContent.image}
            available={carContent.available}
            carName={carContent.carName}
            personal={carContent.personal}
            personal2={carContent.personal2}
            seater={carContent.seater}
            type={carContent.type}
            fuelType={carContent.fuelType}
            location={carContent.location}
          />
 
      </div>
    </div>
  );
}

export default Car;

function CarCard({ image, available, carName, personal, personal2, seater, type, fuelType, location }) {
  return (
    <div className={styles.carCard}>
      <div className={styles.isAvaliable}>{available}</div>
      <div className={styles.image}>
        <img src={image} alt={carName} className={styles.carImage} />
      </div>
      <div className={styles.name}>
        <p>{carName}</p>
        <div className={styles.per}>{personal}.{personal2}</div>
      </div>
      <div className={styles.internalDetail}>
        <div className={styles.t1}>
          <div className={styles.fun}>
            <img src={seaterIcon} alt="seats" className={styles.img} />
            {seater}
          </div>
          <div className={styles.fun}>
            <img src={typeIcon} alt="transmission" className={styles.img} />
            {type}
          </div>
        </div>
        <div className={styles.t1}>
          <div className={styles.fun}>
            <img src={dieselIcon} alt="fuel type" className={styles.img} />
            {fuelType}
          </div>
          <div className={styles.fun}>
            <img src={locationIcon} alt="location" className={styles.img} />
            {location}
          </div>
        </div>
      </div>
      <div className={styles.button}>
        <button className={`${styles.butt} butt`}>Book Now</button>
      </div>
    </div>
  );
}