import React from 'react';
import './Experience.css';
import { motion } from 'framer-motion';

export default function Experience({ experience, education }) {
    return (
        <section id="experience" className="experience-section">
            <h2 className="section-title">Experience & Education</h2>

            <div className="experience-container">
                <div className="timeline-column">
                    <h3 className="column-title">Work Experience</h3>
                    <div className="timeline">
                        {experience?.map((exp, index) => (
                            <motion.div
                                Key={index}
                                className="timeline-item"
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.1 }}
                                viewport={{ once: true }}
                            >
                                <div className="timeline-dot"></div>
                                <div className="timeline-content">
                                    <span className="timeline-date">{exp.duration}</span>
                                    <h4 className="timeline-role">{exp.role}</h4>
                                    <h5 className="timeline-org">{exp.organization}</h5>
                                    <p className="timeline-desc">{exp.description}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                <div className="timeline-column">
                    <h3 className="column-title">Education</h3>
                    <div className="timeline">
                        {education?.map((edu, index) => (
                            <motion.div
                                key={index}
                                className="timeline-item"
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.1 }}
                                viewport={{ once: true }}
                            >
                                <div className="timeline-dot"></div>
                                <div className="timeline-content">
                                    <span className="timeline-date">{edu.year}</span>
                                    <h4 className="timeline-role">{edu.degree}</h4>
                                    <h5 className="timeline-org">{edu.institute}</h5>
                                    <p className="timeline-desc">Score: {edu.score}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
