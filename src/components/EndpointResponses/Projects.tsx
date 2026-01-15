import styles from "@/components/EndpointResponses/EndpointResponses.module.css";
import { useState } from "react";

enum status {
  WorkInProgress,
  Complete,
}

interface Project {
  title: string;
  description: string;
  status: status;
  tech: string[];
  repoUrl: string[];
  projectImg: string[];
}

interface Props {
  onOpenImage: (url: string[], index: number) => void;
}

export const Projects = ({ onOpenImage }: Props) => {
  const data: Project[] = [
    {
      title: "Calalog",
      description:
        "A time-centric calendar concept focused on visualizing schedules as continuous cycles rather than traditional lists. The application explores an analog-inspired UI where events are represented as segments on a time dial.",
      status: status.Complete,
      tech: [
        "React",
        "TypeScript",
        ".NET 10",
        "ASP.NET Core Web API",
        "Entity Framework Core",
        "Azure SQL",
        "REST APIs",
        "CI/CD",
      ],
      repoUrl: [],
      projectImg: ["day-view.png", "day-view2.png", "week-view.png"],
    },

    {
      title: "AiCook",
      description:
        "A recipe application built around an AI-powered API that generates fully structured recipes from natural language prompts. The backend uses Azure OpenAI with enforced JSON schema responses to produce consistent recipe data, which is then persisted and served through a REST API for client consumption.",
      status: status.Complete,
      tech: [
        "React",
        "TypeScript",
        ".NET 10",
        "ASP.NET Core Web API",
        "Entity Framework Core",
        "SQLite",
        "Azure OpenAI",
        "JSON Schema",
        "REST APIs",
      ],
      repoUrl: ["https://github.com/Sintorisan/AiCook"],
      projectImg: ["ai-cook.png"],
    },
    {
      title: "Steam Games Library",
      description:
        "A cross-platform Steam library manager that detects installed games using local VDF files, launches and installs games via Steam protocol links, and fetches game metadata from the Steam Web API. Built with .NET and GTK for native desktop performance on Linux and Windows.",
      status: status.Complete,
      tech: [
        "GTK 4",
        "GirCore.Gtk",
        ".NET 10",
        "C#",
        "SQLite",
        "Steam Web API",
        "VDF Parsing",
        "Cross-platform Desktop",
      ],
      repoUrl: [
        "https://github.com/Sintorisan/GameLibrary",
        "https://github.com/Sintorisan/VdfParser",
      ],
      projectImg: ["game-lib-ui.png"],
    },
    {
      title: "Geop",
      description:
        "A geographical polling app where users can vote and view results visualized on a map, segmented by region. The app provides real-time feedback, interactive data display, a reward system, and social features like following users and viewing their activity.",
      status: status.WorkInProgress,
      tech: [
        "Blazor Hybrid",
        ".NET 8",
        "ASP.NET Core Web API",
        "Entity Framework Core",
        "Azure SQL",
        "Leaflet.js",
        "GeoJSON",
        "Identity",
        "Clean Architecture",
      ],
      repoUrl: [],
      projectImg: [
        "create-poll.png",
        "poll-overview.png",
        "total-results.png",
        "regional-results.png",
      ],
    },
    {
      title: "sindri.dev",
      description: "My personal homepage/portfolio",
      status: status.WorkInProgress,
      tech: ["Next.js", "React", "TypeScript"],
      repoUrl: ["https://github.com/Sintorisan/portfolio"],
      projectImg: [],
    },
  ];

  const [isNormalized, setIsNormalized] = useState(false);
  const [projectDisplay, setProjectDisplay] = useState<Project[]>(data);

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedValue = e.target.value;

    if (selectedValue === "") {
      setProjectDisplay(data);
    } else {
      const selectedStatus = parseInt(selectedValue, 10) as status;
      const filtered = data.filter((proj) => proj.status === selectedStatus);
      setProjectDisplay(filtered);
    }
  };

  return (
    <div className={styles.responseWrapper}>
      <div className={styles.labelRow}>
        <span className={styles.responseLabel}>Projects Response</span>
        <select
          className={styles.buttonBase}
          onChange={handleSortChange}
          defaultValue=""
        >
          <option value="">All Projects</option>
          <option value={status.WorkInProgress}>Work In Progress</option>
          <option value={status.Complete}>Complete</option>
        </select>
      </div>
      {!isNormalized ? (
        <div className={styles.responseBody}>
          {"[ "}
          {projectDisplay.map((proj, index) => (
            <ul key={index} className={styles.jsonScheme}>
              {"{ "}
              <li className={styles.jsonScheme}>
                <span className={styles.jsonKey}>&quot;title&quot;</span> :{" "}
                <span className={styles.stringValue}>
                  &quot;{proj.title}&quot;
                </span>
                ,
              </li>
              <li className={styles.jsonScheme}>
                <span className={styles.jsonKey}>&quot;description&quot;</span>{" "}
                :{" "}
                <span className={styles.stringValue}>
                  &quot;{proj.description}&quot;
                </span>
                ,
              </li>
              <li className={styles.jsonScheme}>
                <span className={styles.jsonKey}>&quot;status&quot;</span> :{" "}
                <span className={styles.stringValue}>
                  &quot;{status[proj.status]}&quot;
                </span>
                ,
              </li>
              <li className={styles.jsonScheme}>
                <span className={styles.jsonKey}>&quot;tech&quot;</span> :{" ["}
                {proj.tech.map((tech, index) => (
                  <span key={index} className={styles.stringValue}>
                    &quot;{tech}&quot;{index < proj.tech.length - 1 ? ", " : ""}
                  </span>
                ))}
                {"],"}
              </li>
              <li className={styles.jsonScheme}>
                <span className={styles.jsonKey}>&quot;repoUrl&quot;</span> :{" "}
                <span className={styles.stringValue}>
                  {proj.repoUrl.length === 0
                    ? "Private"
                    : proj.repoUrl.map((repo, index) => (
                        <a key={index} className={styles.linkValue} href={repo}>
                          &quot;
                          {repo}
                          &quot;
                          {index < proj.repoUrl.length - 1 ? ", " : ""}
                        </a>
                      ))}
                </span>
                ,
              </li>
              <li className={styles.jsonScheme}>
                <span className={styles.jsonKey}>&quot;projectImg&quot;</span> :
                {" ["}
                {proj.projectImg.map((img, index) => (
                  <span
                    key={index}
                    className={styles.linkValue}
                    onClick={() => onOpenImage(proj.projectImg, index)}
                  >
                    &quot;{img}&quot;
                    {index < proj.projectImg.length - 1 ? ", " : ""}
                  </span>
                ))}
                {"],"}
              </li>
              {"}"}
              {index < projectDisplay.length - 1 ? ", " : ""}
            </ul>
          ))}
          {" ]"}
        </div>
      ) : (
        <div className={`${styles.responseBody} ${styles.normalized}`}>
          {projectDisplay.map((proj, index) => (
            <div key={index}>
              <p>
                <strong>Title:</strong> {proj.title}
              </p>
              <p>
                <strong>Description:</strong> {proj.description}
              </p>
              <p>
                <strong>Status:</strong> {status[proj.status]}
              </p>
              <p>
                <strong>Technologies:</strong> {proj.tech.join(", ")}
              </p>
              <p>
                <strong>Repository:</strong>{" "}
                {proj.repoUrl.length === 0
                  ? "Private"
                  : proj.repoUrl.map((repo, i) => (
                      <a
                        key={i}
                        className={styles.normalizedLinkValue}
                        href={repo}
                      >
                        {repo}
                      </a>
                    ))}
              </p>
              <p>
                <strong>Images:</strong>{" "}
                {proj.projectImg.map((img, index) => (
                  <span key={index}>
                    <span
                      className={styles.normalizedLinkValue}
                      onClick={() => onOpenImage(proj.projectImg, index)}
                    >
                      {img}
                    </span>
                    {index < proj.projectImg.length - 1 ? " - " : ""}
                  </span>
                ))}
              </p>
              {projectDisplay.length - 1 > index ? (
                <hr style={{ margin: "1rem 0" }} />
              ) : (
                ""
              )}
            </div>
          ))}
        </div>
      )}
      <button
        className={styles.normalizeButton}
        onClick={() => setIsNormalized(!isNormalized)}
      >
        {!isNormalized ? "Normalize" : "Json"}
      </button>
    </div>
  );
};
