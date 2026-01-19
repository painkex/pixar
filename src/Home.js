import React from 'react';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

function Home() {
  const [isRed, setIsRed] = useState(false);

  useEffect(() => {
    const colorInterval = setInterval(() => {
      setIsRed((prevIsRed) => !prevIsRed);
    }, 1000);

    return () => clearInterval(colorInterval);
  }, []);

  return (
    <div className='flex justify-center items-center h-screen mb-48'>
      <div className='flex flex-col items-center space-y-8'>
        <motion.img
          src='./JOJOBIGHD.png'
          className='w-2/5 sm:w-1/2 md:w-2/5'
          initial={{ opacity: 0, y: -100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
        />

        <motion.div
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.8 }}
        >
          <motion.img
            className='w-32 h-32 sm:w-40 sm:h-40'
            src='./pixarBall.png'
            initial={{ y: -80 }}
            animate={{ y: 0, transition: { type: 'spring', stiffness: 800, damping: 3 } }}
            whileTap={{ scale: 0.8, y: -30, rotate: 180 }}
            whileHover={{ rotate: 360 }}
          />
        </motion.div>

        <div className='flex flex-row flex-nowrap justify-center space-x-2'>
          <motion.p
            className={`ToyStory2 text-6xl sm:text-3xl md:text-6xl font-extralight transition duration-100 ${isRed ? 'red_buzz' : 'green_buzz'}`}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            S
          </motion.p>
          <motion.p
            className='ToyStory2 text-6xl sm:text-3xl md:text-6xl purple_buzz font-extralight'
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
          >
            o
          </motion.p>
          <motion.p
            className='ToyStory2 text-6xl sm:text-3xl md:text-6xl green_buzz font-extralight'
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
          >
            f
          </motion.p>
          <motion.p
            className='ToyStory2 text-6xl sm:text-3xl md:text-6xl purple_buzz font-extralight'
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
          >
            t
          </motion.p>
          <motion.p
            className='ToyStory2 text-6xl sm:text-3xl md:text-6xl white_buzz font-extralight'
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 1 }}
          >
            w
          </motion.p>
          <motion.p
            className='ToyStory2 text-6xl sm:text-3xl md:text-6xl red_buzz font-extralight'
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
          >
            a
          </motion.p>
          <motion.p
            className='ToyStory2 text-6xl sm:text-3xl md:text-6xl white_buzz font-extralight'
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 1.4 }}
          >
            r
          </motion.p>
          <motion.p
            className='ToyStory2 text-6xl sm:text-3xl md:text-6xl red_buzz font-extralight'
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 1.6 }}
          >
            e
          </motion.p>
          <motion.img
            src='./Buzzfly.png'
            className='w-48 sm:w-64 md:w-80'
            initial={{ opacity: 0, rotate: -180 }}
            animate={{ opacity: 1, rotate: 0 }}
            transition={{ duration: 1, delay: 1.8, ease: 'backOut' }}
          />
          <motion.p
            className='ToyStory2 text-6xl sm:text-3xl md:text-6xl green_buzz font-extralight'
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 2 }}
          >
            D
          </motion.p>
          <motion.p
            className='ToyStory2 text-6xl sm:text-3xl md:text-6xl purple_buzz font-extralight'
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 2.2 }}
          >
            e
          </motion.p>
          <motion.p
            className='ToyStory2 text-6xl sm:text-3xl md:text-6xl green_buzz font-extralight'
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 2.4 }}
          >
            v
          </motion.p>
          <motion.p
            className='ToyStory2 text-6xl sm:text-3xl md:text-6xl red_buzz font-extralight'
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 2.6 }}
          >
            e
          </motion.p>
          <motion.p
            className='ToyStory2 text-6xl sm:text-3xl md:text-6xl purple_buzz font-extralight'
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 2.8 }}
          >
            l
          </motion.p>
          <motion.p
            className='ToyStory2 text-6xl sm:text-3xl md:text-6xl white_buzz font-extralight'
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 3 }}
          >
            o
          </motion.p>
          <motion.p
            className='ToyStory2 text-6xl sm:text-3xl md:text-6xl red_buzz font-extralight'
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 3.2 }}
          >
            p
          </motion.p>
          <motion.p
            className='ToyStory2 text-6xl sm:text-3xl md:text-6xl purple_buzz font-extralight'
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 3.4 }}
          >
            e
          </motion.p>
          <motion.p
            className={`ToyStory2 text-6xl sm:text-3xl md:text-6xl font-extralight transition duration-100 ${isRed ? 'green_buzz' : 'red_buzz'}`}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 3.6 }}
          >
            r
          </motion.p>
        </div>
      </div>
    </div>
  );
}

export default Home;
