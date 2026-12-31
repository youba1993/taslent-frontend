import React from 'react';
import "./projets.css"
import ImageSlider from './ImageSlider';


const ProjectCard = ({ image, heading, text, link }) => {
    return (
        <div className='p-card'>
            <div className='project-image'>
                {/* <img alt='visite' src={image} /> */}
                <ImageSlider slides={image} label={heading} />
            </div>

            <h4>{heading}</h4>
            <p>{text}</p>
            {link && <a href={link} target="_blank" rel="noopener noreferrer">Voir la page</a>}

        </div>
    )
}

export default ProjectCard