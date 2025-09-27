import React, { useState, useRef } from 'react';
import styles from '../css/addCar.module.css';

function AddCar() {
    const [selectedImage, setSelectedImage] = useState(null);
    const fileInputRef = useRef(null);

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const imageUrl = URL.createObjectURL(file);
            setSelectedImage(imageUrl);
        }
    };

    const handleImageClick = () => {
        fileInputRef.current.click();
    };
    return (
        <div className={`${styles.addCar} addCar`}>
            <div className={`${styles.heroSection} heroSection`}>
                <h1>Clean & Corporate</h1>
                <p>Add car for renting</p>
            </div>
            <div className={`${styles.rap} rap`}>
                <div className={`${styles.drap} drap`}>
                    
                    <div className={`${styles.right} right`}>
                   
                            <input type="text" placeholder='Car Name (e.g., Maruti Suzuki Swift)'  className={`${styles.carFild} carFild`} />
                            <input type="text" placeholder='Car Model (e.g., Swift)' className={`${styles.carFild} carFild`} />
                            <input type="text" placeholder='Car Type (e.g., Sedan)' className={`${styles.carFild} carFild`} />
                            <input type="number" defaultValue={4} className={`${styles.carFild} carFild`} />
                            <input type="text" placeholder='Car Fuel Type (e.g., Petrol)' className={`${styles.carFild} carFild`} />
                            <input type="text" placeholder='Car Location (e.g., Mumbai)' className={`${styles.carFild} carFild`} />
                            <input type="number" placeholder='Car Price (e.g., 1000)' className={`${styles.carFild} carFild`} />
                        
                    </div>
                    <div className={`${styles.left} left`}>
                        <div className={styles.images}>
                            <input 
                                type="file" 
                                ref={fileInputRef}
                                accept="image/*" 
                                onChange={handleImageChange}
                                className={styles.fileInput}
                            />
                            <div 
                                className={styles.imageContainer}
                                onClick={handleImageClick}
                            >
                                {selectedImage ? (
                                    <img 
                                        src={selectedImage} 
                                        alt="Selected car" 
                                        className={styles.imagePreview}
                                    />
                                ) : (
                                    <div className={styles.uploadPlaceholder}>
                                        <span className={styles.plusIcon}>+</span>
                                        <p>Click to upload car image</p>
                                    </div>
                                )}
                            </div>
                            <button 
                                type="button" 
                                onClick={handleImageClick}
                                className={styles.uploadButton}
                            >
                                {selectedImage ? 'Change Image' : 'Upload Image'}
                            </button>
                        </div>
                            <textarea name="" id="" cols="30" rows="10" placeholder='Car Description'></textarea>
                        
                    </div>
                </div>
                <button className={`${styles.addCarButton} addCarButton`}> Add Car</button>

            </div>
        </div>
    )
}

export default AddCar
