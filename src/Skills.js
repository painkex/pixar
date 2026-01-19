import React, { useState } from 'react';
import { motion } from 'framer-motion';

const skills = [
    {
        id: 1,
        icon: <img src="./html.svg" alt="HTML" />
    },
    {
        id: 2,
        icon: <img src="./css.svg" alt="CSS" />
    },
    {
        id: 3,
        icon: <img src="./js.svg" alt="JavaScript" />
    },
    {
        id: 4,
        icon: <img src="./react.svg" alt="React" />
    },
    {
        id: 5,
        icon: <img src="./tailwind.svg" alt="Tailwind CSS" />
    },
    {
        id: 6,
        icon: <img src="./cpp.svg" alt="C++" />
    },
    {
        id: 7,
        icon: <img src="./qt.svg" alt="Qt" />
    },
    {
        id: 8,
        icon: <img src="./python.svg" alt="Python" />
    },
];



function Skills() {return (
    <>

        <div className='flex flex-col justify-center items-center mt-80'>
            <div className='text-white font-black text-4xl text-center bighero'>
                <motion.span
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 1, ease: "easeOut" }}
                    whileHover={{ scale: 1.2, transition: { duration: 0.3 } }}
                >
                    You can
                </motion.span>
                <motion.span
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1, duration: 1, ease: "easeOut" }}
                    whileHover={{ scale: 1.2, transition: { duration: 0.3 } }}
                    style={{ color: '#BD252B' }}
                >
                    {" "}
                    check
                </motion.span>
                <motion.span
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.5, duration: 1, ease: "easeOut" }}
                    whileHover={{ scale: 1.2, transition: { duration: 0.3 } }}
                >
                    {" "}
                    my
                </motion.span>
                <motion.span
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 2, duration: 1, ease: "easeOut" }}
                    whileHover={{ scale: 1.2, transition: { duration: 0.3 } }}
                    style={{ color: '#3E2E85' }}
                >
                    {" "}
                    stack
                </motion.span>
                <motion.span
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 2.5, duration: 1, ease: "easeOut" }}
                    whileHover={{ scale: 1.2, transition: { duration: 0.3 } }}
                >
                    {" "}
                    right
                </motion.span>
                <motion.span
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 3, duration: 1, ease: "easeOut" }}
                    whileHover={{ scale: 1.2, transition: { duration: 0.3 } }}
                >
                    {" "}
                    here
                </motion.span>
            </div>

            <div className='flex flex-wrap justify-center items-center space-x-4'>
                {skills.map((skill) => (
                    <motion.div
                        key={skill.id}
                        whileHover={{
                            scale: 1.2,
                            rotate: [0, -10, 10, -10, 0],
                            transition: { duration: 0.3 },
                        }}
                        whileTap={{ scale: 0.9, rotate: 1 }}
                        initial={{ opacity: 0.8, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className='mt-2'
                    >
                        <button className='w-24 sm:w-32 md:w-40 '>
                            <div>
                                <div className='text-white'>{skill.icon}</div>
                            </div>
                        </button>
                    </motion.div>
                ))}
            </div>
        </div>
    </>
);
}


export default Skills