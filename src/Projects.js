import React from "react";
import { motion } from "framer-motion";


function Projects() {
    const projects = [
        {
            id: 1,
            name: "MeetBall",
            description: "Application permettant de rejoindre ou de créer des parties de basketball sur Paris, application finale réalisée et pitchée lors du demoday au wagon",
            image: "./meetball.jpeg"
        },
        {
            id: 2,
            name: "MeetPeople",
            description: "Plateforme permettant aux utilisateurs de prendre des cours particuliers avec un developpeur qualifié, première application réalisée au wagon en tant que chef de projet",
            image: "./meetball.jpeg"
        },
        {
            id: 3,
            name: "Expenses Tracker",
            description: "Application permettant tracker toutes les dépenses réalisées durant l'année, projet réalisé dans le but d'apprendre le framework React",
            image: "./meetball.jpeg"
        },
        {
            id: 4,
            name: "MeetBall",
            description: "Application permettant de rejoindre ou de créer des parties de basketball sur Paris, application finale réalisée et pitchée lors du demoday au wagon",
            image: "./meetball.jpeg"
        },
        {
            id: 5,
            name: "FreeShippingWatcher",
            description: "Application permettant de trouver des produits Amazonn pour un meilleur prix, projet réalisé avec la T3 stack",
            image: "./meetball.jpeg"
        },
        {
            id: 6,
            name: "MeetBall Mobile *coming soon*",
            description: "Application permettant de rejoindre ou de créer des parties de basketball sur Paris",
            image: "./meetball.jpeg"
        },
    ]
    return (
        <><div className='text-center text-white font-bold text-3xl m-16 pixar mt-40 '>
            <motion.span
                whileHover={{ scale: 1.2 }}
                transition={{ duration: 0.3 }}
            >
                Right
            </motion.span>
            <motion.span
                whileHover={{ scale: 1.2 }}
                transition={{ duration: 0.3 }}
                style={{ color: '#FFCC00' }}
            >
                {" "}
                below
            </motion.span>
            <motion.span
                whileHover={{ scale: 1.2 }}
                transition={{ duration: 0.3 }}
            >
                {" "}
                , you can
            </motion.span>
            <motion.span
                whileHover={{ scale: 1.2 }}
                transition={{ duration: 0.3 }}
                style={{ color: '#00FFFF' }}
            >
                {" "}
                check
            </motion.span>
            <motion.span
                whileHover={{ scale: 1.2 }}
                transition={{ duration: 0.3 }}
            >
                {" "}
                all my
            </motion.span>
            <motion.span
                whileHover={{ scale: 1.2 }}
                transition={{ duration: 0.3 }}
            >
                {" "}
                projects
            </motion.span>
            <motion.span
                whileHover={{ scale: 1.2 }}
                transition={{ duration: 0.3 }}
                style={{ color: '#FFCC00' }}
            >
                {" "}
                I have done
            </motion.span>
            <motion.span
                whileHover={{ scale: 1.2 }}
                transition={{ duration: 0.3 }}
            >
                {" "}
                since now
            </motion.span>
            <motion.span
                whileHover={{ scale: 1.2 }}
                transition={{ duration: 0.3 }}
            >
                {" "}
                !
            </motion.span>
        </div>
            <div className='flex justify-center items-center'>
                <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
                    {projects.map((project) => (
                        <motion.div
                            key={project.id}
                            whileHover={{
                                scale: 1.05,
                                transition: { duration: 0.3 },
                            }}
                            whileTap={{ scale: 0.95 }}
                            initial={{ opacity: 0.8, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className='max-w-xs bg-slate-400 rounded-lg overflow-hidden'
                        >
                            <div className='flex flex-col justify-between h-full'>
                                <img src={project.image} alt={project.name} className='w-full h-auto' />
                                <div className='p-4'>
                                    <div className='text-white font-bold text-center'>{project.name}</div>
                                    <div className='text-white'>{project.description}</div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div></>
    );
}






export default Projects;
