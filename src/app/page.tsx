'use client';
import React from 'react';
import { useRouter } from 'next/navigation';
import styles from './home.module.css';
import { FaArrowUp } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import { Typewriter } from 'react-simple-typewriter';
import { homePageText } from '.';

const HomePage = () => {
  const router = useRouter();

  // 滾動到頁面頂部的函數
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className={styles.container}>
      {/* 頁面標題和副標題 */}
      <header className={styles.header}>
        <h1 className={styles.title}>
          <Typewriter
            words={[homePageText.title, "陳蔚霆"]}
            loop={false}
            cursor
            cursorStyle='_'
            typeSpeed={100}
            deleteSpeed={100}
            delaySpeed={3000}
          />
        </h1>
        <p className={styles.subtitle}>{homePageText.subtitle}</p>
      </header>

      {/* 項目展示部分 */}
      <section className={`${styles.section} ${styles.projects}`}>
        <h2 className={styles.sectionTitle}>Featured Projects</h2>
        <AnimatePresence>
          <div className={styles.projectsGrid}>
            {homePageText.projects.map((project) => (
              <motion.div
                key={project.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => router.push(project.link)}
                className={styles.projectCard}
              >
                <div className={styles.projectImageContainer}>
                  <motion.img
                    src={project.src}
                    className={styles.projectImage}
                    alt={project.alt}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  />
                </div>
                <div className={styles.projectContent}>
                  <h3 className={styles.projectTitle}>{project.alt}</h3>
                  <div className={styles.projectTags}>
                    {project.tags.map((tag, index) => (
                      <span key={index} className={styles.projectTag}>{tag}</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </AnimatePresence>
      </section>

      {/* 工作經歷部分 */}
      <section className={`${styles.section} ${styles.experience}`}>
        <h2 className={styles.sectionTitle}>{homePageText.experience.title}</h2>
        {homePageText.experience.jobs.map((job, index) => (
          <div key={index} className={styles.scrollableCard} style={{ margin: '0 auto' }}>
            <h3>{job.role} - {job.company}</h3>
            <p>{job.duration}</p>
            <p>{job.description}</p>
            {job.iconSrc && (
              <img src={job.iconSrc} alt="icon" className={styles.projectIcon} />
            )}
          </div>
        ))}
      </section>

      {/* 返回頂部按鈕 */}
      <div className="flex justify-end">
        <motion.button
          className="item-centered bg-blue-500 text-white p-4 rounded-full shadow-lg"
          onClick={scrollToTop}
          whileTap={{ scale: 0.9 }}
          animate={{ y: [0, -10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <FaArrowUp size={24} />
        </motion.button>
      </div>
    </div>
  );
};

export default HomePage;
