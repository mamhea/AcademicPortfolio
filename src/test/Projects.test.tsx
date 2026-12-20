
import { beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";

import ProjectsPage from "../pages/Projects";

const mockProjects = vi.hoisted(() => [] as {
  id: string;
  title: string;
  description: string;
  category: "Programming" | "Science" | "Engineering" | "Other";
  technologies: string[];
  githubUrl?: string;
  demoUrl?: string;
}[]);

vi.mock("../data/projects", () => ({
  projects: mockProjects,
}));

describe("ProjectsPage", () => {
  beforeEach(() => {
    mockProjects.splice(0, mockProjects.length);
  });

  it("應該正確顯示頁面標題", () => {
    render(<ProjectsPage />);

    expect(
      screen.getByRole("heading", { name: "專案作品" }),
    ).toBeInTheDocument();

    expect(
      screen.getByText("PROJECTS & DEVELOPMENT"),
    ).toBeInTheDocument();
  });

  it("應該顯示五種分類篩選按鈕", () => {
    render(<ProjectsPage />);

    const expectedCategories = [
      "全部專案",
      "程式設計",
      "科學研究",
      "工程實作",
      "其他",
    ];

    expectedCategories.forEach((category) => {
      expect(
        screen.getByRole("button", { name: category }),
      ).toBeInTheDocument();
    });
  });

  it("沒有專案資料時應該顯示空狀態", () => {
    render(<ProjectsPage />);

    expect(
      screen.getByRole("heading", { name: "專案資料整理中" }),
    ).toBeInTheDocument();
  });

  it("點擊分類後應該正確篩選專案", () => {
    mockProjects.push(
      {
        id: "programming-1",
        title: "程式開發專案",
        description: "這是一個程式設計專案。",
        category: "Programming",
        technologies: ["React", "TypeScript"],
      },
      {
        id: "science-1",
        title: "科學研究專案",
        description: "這是一個科學研究專案。",
        category: "Science",
        technologies: ["Python"],
      },
    );

    render(<ProjectsPage />);

    expect(
      screen.getByRole("heading", { name: "程式開發專案" }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("heading", { name: "科學研究專案" }),
    ).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("button", { name: "程式設計" }),
    );

    expect(
      screen.getByRole("heading", { name: "程式開發專案" }),
    ).toBeInTheDocument();

    expect(
      screen.queryByRole("heading", { name: "科學研究專案" }),
    ).not.toBeInTheDocument();
  });

  it("應該正確顯示技術標籤及 GitHub、Demo 連結", () => {
    mockProjects.push({
      id: "project-1",
      title: "測試專案",
      description: "用來驗證專案卡片。",
      category: "Programming",
      technologies: ["React", "TypeScript"],
      githubUrl: "https://github.com/example/project",
      demoUrl: "https://example.com",
    });

    render(<ProjectsPage />);

    expect(screen.getByText("React")).toBeInTheDocument();
    expect(screen.getByText("TypeScript")).toBeInTheDocument();

    const githubLink = screen.getByRole("link", {
      name: "測試專案 GitHub 專案",
    });

    const demoLink = screen.getByRole("link", {
      name: "線上展示",
    });

    expect(githubLink).toHaveAttribute(
      "href",
      "https://github.com/example/project",
    );

    expect(demoLink).toHaveAttribute(
      "href",
      "https://example.com",
    );

    expect(githubLink).toHaveAttribute("target", "_blank");
    expect(demoLink).toHaveAttribute("target", "_blank");
  });
});
