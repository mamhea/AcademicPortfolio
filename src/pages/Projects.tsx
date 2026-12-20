import { useState } from "react";
import { FolderKanban, ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";

import { projects } from "../data/projects";
import type { ProjectCategory } from "../types";

import "./Projects.css";

type FilterCategory = "All" | ProjectCategory;

const categories: { value: FilterCategory; label: string }[] = [
    { value: "All", label: "全部專案" },
    { value: "Programming", label: "程式設計" },
    { value: "Science", label: "科學研究" },
    { value: "Engineering", label: "工程實作" },
    { value: "Other", label: "其他" },
];

function ProjectsPage() {
    const [activeCategory, setActiveCategory] =
        useState<FilterCategory>("All");

    const filteredProjects =
        activeCategory === "All"
            ? projects
            : projects.filter(
                (project) => project.category === activeCategory,
            );

    return (
        <main className="projects-page">
            <div className="projects-container">
                <header className="projects-header">
                    <p className="projects-eyebrow">
                        PROJECTS & DEVELOPMENT
                    </p>

                    <h1>專案作品</h1>

                    <p className="projects-subtitle">
                        整理程式開發、科學研究與工程實作成果，
                        展示從構想到實現的學習歷程。
                    </p>
                </header>

                <nav
                    className="projects-filters"
                    aria-label="專案分類篩選"
                >
                    {categories.map((category) => (
                        <button
                            key={category.value}
                            type="button"
                            className={`projects-filter ${activeCategory === category.value
                                ? "active"
                                : ""
                                }`}
                            aria-pressed={activeCategory === category.value}
                            onClick={() => setActiveCategory(category.value)}
                        >
                            {category.label}
                        </button>
                    ))}
                </nav>

                {filteredProjects.length > 0 ? (
                    <section
                        className="projects-grid"
                        aria-label="專案列表"
                    >
                        {filteredProjects.map((project) => (
                            <article
                                className="project-card"
                                key={project.id}
                            >
                                {project.image && (
                                    <div className="project-image">
                                        <img
                                            src={project.image}
                                            alt={`${project.title} 專案圖片`}
                                            loading="lazy"
                                        />
                                    </div>
                                )}

                                <div className="project-content">
                                    <span className="project-category">
                                        {categories.find(
                                            (item) => item.value === project.category,
                                        )?.label ?? project.category}
                                    </span>

                                    <h2>{project.title}</h2>

                                    <p className="project-description">
                                        {project.description}
                                    </p>

                                    {project.technologies.length > 0 && (
                                        <div
                                            className="project-technologies"
                                            aria-label="使用技術"
                                        >
                                            {project.technologies.map((technology) => (
                                                <span key={technology}>
                                                    {technology}
                                                </span>
                                            ))}
                                        </div>
                                    )}

                                    <div className="project-links">
                                        {project.githubUrl && (
                                            <a
                                                href={project.githubUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                aria-label={`${project.title} GitHub 專案`}
                                            >
                                                <FaGithub size={17} />
                                                GitHub
                                            </a>
                                        )}

                                        {project.demoUrl && (
                                            <a
                                                href={project.demoUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                            >
                                                <ExternalLink size={17} />
                                                線上展示
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </article>
                        ))}
                    </section>
                ) : (
                    <div className="projects-empty">
                        <FolderKanban
                            size={44}
                            strokeWidth={1.5}
                            aria-hidden="true"
                        />

                        <h2>
                            {activeCategory === "All"
                                ? "專案資料整理中"
                                : "此分類目前沒有專案"}
                        </h2>

                        <p>
                            {activeCategory === "All"
                                ? "專案內容完成整理後，將會在此展示。"
                                : "目前尚無符合此分類的公開專案。"}
                        </p>
                    </div>
                )}
            </div>
        </main>
    );
}

export default ProjectsPage;
