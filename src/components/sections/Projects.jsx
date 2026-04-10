import React, { useEffect, useState } from 'react';
import './Projects.css';

export default function Projects() {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProjects = async () => {
            try {
                const res = await fetch('http://localhost:5000/api/projects');
                const data = await res.json();
                if (data && data.length > 0) {
                    setProjects(data);
                } else {
                    // Fallback dummy data if no projects found
                    setProjects(dummyProjects);
                }
            } catch (error) {
                console.error('Error fetching projects:', error);
                setProjects(dummyProjects);
            } finally {
                setLoading(false);
            }
        };
        fetchProjects();
    }, []);

    const dummyProjects = [
        {
            _id: '1',
            title: 'E-commerce Platform',
            description: 'A full-stack e-commerce solution with payment integration and user dashboard.',
            techStack: ['React', 'Node.js', 'MongoDB', 'Stripe'],
            liveUrl: '#',
            repoUrl: '#',
            imageUrl: 'https://images.unsplash.com/photo-1557821552-17105176677c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1032&q=80'
        },
        {
            _id: '2',
            title: '3D Portfolio',
            description: 'Interactive 3D portfolio website showcasing creative works and skills.',
            techStack: ['Three.js', 'React Three Fiber', 'GSAP'],
            liveUrl: '#',
            repoUrl: '#',
            imageUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=870&q=80'
        },
        {
            _id: '3',
            title: 'Task Management App',
            description: 'Collaborative task management tool with real-time updates.',
            techStack: ['Next.js', 'Firebase', 'Tailwind CSS'],
            liveUrl: '#',
            repoUrl: '#',
            imageUrl: 'https://images.unsplash.com/photo-1540350394557-8d14678e7f91?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1032&q=80'
        }
    ];

    if (loading) return <div className="projects-loading">Loading Projects...</div>;

    return (
        <section id="projects" className="projects-section">
            <h2 className="section-title">Featured Projects</h2>
            <div className="projects-grid">
                {projects.map((project) => (
                    <div key={project._id} className="project-card">
                        <div className="project-image-container">
                            <img src={project.imageUrl} alt={project.title} className="project-image" />
                        </div>
                        <div className="project-content">
                            <h3 className="project-title">{project.title}</h3>
                            <p className="project-description">{project.description}</p>
                            <div className="project-tech">
                                {project.techStack.map((tech, index) => (
                                    <span key={index} className="tech-tag">{tech}</span>
                                ))}
                            </div>
                            <div className="project-links">
                                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-project">Live Demo</a>
                                <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="btn-project btn-outline-project">GitHub</a>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
