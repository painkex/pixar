import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

function Bio() {
    const { ref, inView } = useInView({
        triggerOnce: true, // Ensure the animations trigger only once
        threshold: 0.1 // Trigger when 10% of the component is visible
    });

    return (
        <div id="bio-section" className='flex justify-center items-center h-screen mb-44 mt-80'>
            <div ref={ref} className='flex flex-col md:flex-row md:justify-center w-full md:w-3/4 lg:w-2/3 xl:w-1/2'>
                <motion.div
                    className='rounded-md flex flex-col p-3 md:p-6 gap-x-4 m-5 md:mr-10 md:w-1/3'
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                >
                    <img src='./jojopixar.png' alt='Joel' className='rounded-full border-white mx-auto w-2/4 md:w-2/3 lg:w-full' />
                </motion.div>

                <motion.div
                    className='flex flex-col gap-y-5 md:w-2/3'
                    initial={{ opacity: 0, x: 100 }}
                    animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 100 }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                >
                    <motion.h4
                        className='text-8xl text-white text-center MonstersIncFont flex flex-row justify-center items-center'
                        initial={{ opacity: 0, y: -50 }}
                        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: -50 }}
                        transition={{ duration: 1, delay: 0.5 }}
                    >
                        <motion.img
                            src='./BOB.svg'
                            alt='bob'
                            className='w-32'
                            initial={{ rotate: -180 }}
                            animate={inView ? { rotate: 0 } : { rotate: -180 }}
                            transition={{ duration: 1, delay: 1 }}
                        />
                        b<span className='bob MonsterIncFont'>O</span>uT 
                        <motion.img
                            src='./MonsterInc.png'
                            className='w-32 ml-4'
                            initial={{ rotate: 180 }}
                            animate={inView ? { rotate: 0 } : { rotate: 180 }}
                            transition={{ duration: 1, delay: 1 }}
                        /> 
                        <span className='MonsterIncFont'>E</span>
                    </motion.h4>
                    <motion.div
                        className='text-white text-justify max-w-lg mx-auto md:p-0 MonstersIncFont text-3xl font-thin'
                        initial={{ opacity: 0 }}
                        animate={inView ? { opacity: 1 } : { opacity: 0 }}
                        transition={{ duration: 1, delay: 1.5 }}
                    >
                        Hey there! 👋 I'm a <span className='pixar'>20</span> year-old software developer passionate about building cutting-edge technology solutions. With a solid foundation in web development, I recently achieved an RNCP level <span className='pixar'>6</span> certification in web development. My journey into the world of programming began with self-learning React and JavaScript, where I quickly fell in love with the power and flexibility of these technologies. Eager to expand my skills further, I embarked on a journey with AJC Formation to deepen my expertise in software development, specializing in CPP programming. This led me to obtain an RNCP level <span className='pixar'>7</span> certification as an "Expert in Computer Science and Information Systems." During this time, I've honed my skills in CPP and QT, tackling challenges and crafting elegant solutions. Currently, I'm diving into the exciting field of machine learning and Python, with the aspiration of making machine learning my career focus. With a relentless drive for learning and a passion for innovation, I'm excited to embark on new projects and push the boundaries of what's possible in the world of technology. Let's build something amazing together!
                    </motion.div>
                </motion.div>
            </div>
        </div>
    );
}

export default Bio;
