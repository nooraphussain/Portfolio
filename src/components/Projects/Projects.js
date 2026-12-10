import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";
import stopWatch from "../../Assets/Projects/stopWatch.png";
import quoteGenerator from "../../Assets/Projects/qg.png";
import myTasks from "../../Assets/Projects/myTasks.png";
import calender from "../../Assets/Projects/deskCalender.png";
import fitForge from "../../Assets/Projects/fitForge.png";
import taskTracker from "../../Assets/Projects/taskTracker.png";

function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          My Recent <strong className="purple">Works </strong>
        </h1>
        <p style={{ color: "white" }}>
          Here are a few projects I've worked on recently.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={calender}
              isBlog={false}
              title="Little-Calendar"
              description="A desktop calendar application built with HTML, CSS, JavaScript, and ElectronJS. This project is part of my first journey into building an Electron app."
              ghLink="https://github.com/nooraphussain/Little-Calendar"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={taskTracker}
              isBlog={false}
              title="⏱️ Task Timer Tracker"
              description="A simple and interactive task tracking application built using React. This app allows you to manage tasks with a built-in timer and track productivity in real-time."
              ghLink="https://github.com/nooraphussain/task_tracker"
              demoLink="https://tasktracker-hazel.vercel.app/"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={myTasks}
              isBlog={false}
              title="Todo App 📝"
              description="A simple React-based to-do list application to manage and track tasks with priorities, descriptions, and due dates. Built with React and Tailwind CSS for responsive and modern UI."
              ghLink="https://github.com/nooraphussain/todo-App"
              demoLink="https://my-tasks-hazel-rho.vercel.app"              
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={stopWatch}
              isBlog={false}
              title="React Stopwatch ⏱️"
              description="A simple stopwatch app built with React, using only useState, useEffect, and conditional rendering. Styled with a dark gradient background, interactive buttons, and fun digital-style timer display."
              ghLink="https://github.com/nooraphussain/StopWatch"
              demoLink="https://stop-watch-woad-omega.vercel.app/"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={fitForge}
              isBlog={false}
              title="FitFORGE"
              description="An elegant and scalable e-commerce web application built with Node.js, Express, and MongoDB. Designed for both customers and administrators, FitFORGE integrates essential e-commerce features with powerful tools for sales and product management."
              ghLink="https://github.com/nooraphussain/FitFORGE"
              demoLink="https://fitforge.club/" 
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={quoteGenerator}
              isBlog={false}
              title="Random Quote Generator"
              description="Created a page that displays a random quote every time you click a button. Added some animations and pulled quotes from an API."
              ghLink="https://github.com/nooraphussain/Random-Quote-Generator"
              demoLink="https://nooraphussain.github.io/Random-Quote-Generator/"      
            />
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
