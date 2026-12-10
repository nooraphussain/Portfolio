import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            Hi everyone! I’m <span className="purple">Noora Hussain</span>{" "}
            from <span className="purple">Calicut, India</span>.
            <br />
            I’m currently working as a{" "}
            <span className="purple">Software Developer</span> {" "}
            <span className="">Freelance</span>.
            <br />I hold a B.Sc. (Honors) in{" "}
            <span className="purple">Computer Science</span> from{" "}
            <span className="purple">Hansraj College, Delhi University</span>.
            <br />
            <br />
            Outside of coding, I love engaging in activities that keep me
            creative and inspired:
          </p>

          <ul>
            <li className="about-activity">
              <ImPointRight /> Outdoor Games 🎯
            </li>
            <li className="about-activity">
              <ImPointRight /> Writing Tech Blogs ✍️
            </li>
            <li className="about-activity">
              <ImPointRight /> Traveling and Exploring New Places 🌍
            </li>
          </ul>

          <p style={{ color: "rgb(155 126 172)" }}>
          “Any fool can write code that a computer can understand. Good programmers write code that humans can understand.” {" "}
          </p>
          <footer className="blockquote-footer">Martin Fowler</footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
