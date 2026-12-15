import { render, screen } from "@testing-library/react";
import ProjectCard from "..";
import { SideProject } from "../../../types";

const project: SideProject = {
  label: "Wordle Unlimited",
  title: "Wordle but with access to all the levels",
  url: "https://example.com",
  image: "/images/projects/wordle.png",
  icon: "/images/projects/icons/default.ico",
  category: "side",
  cta: "Play Wordle Unlimited",
};

describe("ProjectCard", () => {
  it("renders the project label and title, with a CTA linking to the project url", () => {
    render(<ProjectCard project={project} />);

    expect(screen.getByText(project.label)).toBeInTheDocument();
    const heading = screen.getByRole("heading", {
      level: 5,
      name: project.title,
    });
    expect(heading).toBeInTheDocument();

    const link = screen.getByRole("link", { name: project.cta });
    expect(link).toHaveAttribute("href", project.url);
    expect(link).toHaveAttribute("target", "_blank");
  });

  it("renders the project screenshot", () => {
    render(<ProjectCard project={project} />);

    expect(
      screen.getByAltText(`Screenshot of the ${project.label} website`)
    ).toBeInTheDocument();
  });
});
