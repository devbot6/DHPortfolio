import type { Project } from "@/types/portfolio";

export const projects: Project[] = [
  {
    title: "Chinese Graph DB Visualization",
    category: "Databases",
    summary:
      "The goal of this project was to transform existing databases, Chinese123 and OBScript, into a visually engaging graph database with clearer organization and visualization. It also enabled interaction from external programs through JDBC and PDBC.",
    stack: ["Neo4j Aura", "SQL", "Python", "VisualParadigm", "JDBC", "PDBC"],
    mediaHref: "/project-media/chinese-graph-db-visualization.pdf",
    mediaType: "pdf",
    mediaAlt: "Written report for the Chinese Graph DB Visualization project",
  },
  {
    title: "Hexapod Robot",
    category: "Robotics",
    summary:
      "This project explores the use of onboard sensing to enable basic autonomous navigation for a legged robotic system using the Hiwonder JetHexa hexapod robot. The focus is on a reliable and understandable obstacle-avoidance system using LiDAR and depth sensing in a controlled environment.",
    stack: ["ROS", "Python", "C++", "PID", "IMU", "LiDAR"],
    mediaHref: "/project-media/hexapod-robot.webp",
    mediaType: "image",
    mediaAlt: "Hexapod robot project photo",
  },
  {
    title: "SchemaSage",
    category: "Software",
    summary:
      "SchemaSage is a Python-based schema inference tool for undocumented PostgreSQL databases. It extracts structural metadata, profiles columns statistically, ranks likely primary keys, infers foreign-key relationships, flags suspicious references, detects polymorphic patterns, and generates JSON and Markdown audit reports for easier inspection.",
    stack: [
      "PostgreSQL",
      "Python",
      "Docker",
      "JSON",
      "CSS",
      "FastAPI",
      "Tailwind CSS",
      "Next.js",
    ],
    mediaHref: "/project-media/schemasage.png",
    mediaType: "image",
    mediaAlt: "SchemaSage project screenshot",
    links: [
      {
        label: "GitHub",
        href: "https://github.com/devbot6/SchemaSage",
        kind: "github",
      },
    ],
  },
];
