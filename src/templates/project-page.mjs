import { getMoreProjectsFor } from "../content/projects/index.mjs";
import {
  renderAboutProject,
  renderBulletSection,
  renderGallerySection,
  renderMediaSection,
  renderMultiMediaSection,
  renderProjectHeader,
  renderProjectsCarousel,
  renderSideBySideSection,
  renderTextSection,
  renderTwoColRequirements,
  renderYouTubeSection,
} from "./sections.mjs";

function renderSection(section) {
  switch (section.type) {
    case "text":
      return renderTextSection(section.title, section.paragraphs);
    case "bullets":
      return renderBulletSection(section.title, section.items, {
        grouped: section.grouped,
      });
    case "requirements-2col":
      return renderTwoColRequirements(
        section.title,
        section.colOne,
        section.colTwo
      );
    case "media":
      return renderMediaSection(section.title, section);
    case "multi-media":
      return renderMultiMediaSection(section.title, section.items);
    case "side-by-side":
      return renderSideBySideSection(section.title, section);
    case "gallery":
      return renderGallerySection(section.title, section);
    case "youtube":
      return renderYouTubeSection(section.title, section);
    default:
      throw new Error(`Unknown project section type: "${section.type}"`);
  }
}

export function renderProjectPage(project) {
  const moreProjects = getMoreProjectsFor(project);
  const moreTitle =
    project.category === "coding"
      ? "More coding projects"
      : "More design projects";
  const moreVariant =
    project.category === "coding" ? "more-coding" : "more-design";

  return `<article class="project-page">
  ${renderProjectHeader(project)}
  ${renderAboutProject(project.about)}
  ${project.sections.map(renderSection).join("\n  ")}
</article>

${renderProjectsCarousel(moreTitle, moreProjects, {
  variant: moreVariant,
  spacedTop: true,
})}`;
}
