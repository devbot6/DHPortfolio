import type { ExperienceItem } from "@/types/portfolio";

export const experience: ExperienceItem[] = [
  {
    title: "Computer Scientist Intern",
    company: "402nd Software Engineering Group, Robins Air Force Base",
    period: "Summer 2023, Summer 2024",
    location: "Warner Robins, GA",
    summary:
      "Worked on software, computer vision, and hardware-adjacent engineering tasks in a defense software environment, gaining hands-on experience across programming, research, and embedded-style prototyping.",
    highlights: [
      "Presented to a panel on supervised vs. unsupervised machine learning topics including linear regression, SVM, k-means, and decision trees.",
      "Implemented YOLOv8 on a quadcopter to detect and classify ground objects in real time.",
      "Developed computer vision logic on a robotic car to detect ball colors and drive to the correct target based on color.",
    ],
    technologies: ["Python", "YOLOv8", "Computer Vision", "Git", "Raspberry Pi"],
  },
  {
    title: "Artificial Intelligence Research Assistant",
    company:
      'Kennesaw State University, "Classifying Road Debris Using Deep Learning Technique in Artificial Intelligence"',
    period: "Aug 2023 - May 2024",
    location: "Marietta, GA",
    summary:
      "Researched deep learning methods for road-debris classification using thermal imagery, with a focus on improving robustness and comparing transfer-learning approaches across multiple CNN architectures.",
    highlights: [
      "Trained and compared VGG16, MobileNetV2, and InceptionResNetV2 with transfer learning across multiple training runs.",
      "Expanded the dataset from 146/73/49 to 875/375/114 images across train, validation, and test splits to improve model robustness.",
      "Used thermal imagery and dataset augmentation to study how data quality and quantity affected model performance.",
    ],
    technologies: ["Python", "TensorFlow", "Keras", "Google Colab", "Thermal Imaging"],
  },
  {
    title: "Lead Programmer and Mentor",
    company: 'Houston County Robotics Team 3635, "The Flying Legion"',
    period: "Aug 2021 - May 2023",
    location: "Warner Robins, GA",
    summary:
      "Led and supported robotics software development while mentoring students in programming fundamentals, debugging workflows, and autonomous robot behavior.",
    highlights: [
      "Programmed an auto-balancing robot on a seesaw platform using encoder feedback and PID control for stability and recovery.",
      "Led autonomous development by implementing PathPlanner-based path planning for repeatable autonomous routines.",
      "Mentored 15+ students in Java programming, robotics software fundamentals, and practical debugging habits through hands-on guidance and code reviews.",
    ],
    technologies: ["Java", "PID Control", "PathPlanner", "Encoders", "Team Leadership"],
  },
];
