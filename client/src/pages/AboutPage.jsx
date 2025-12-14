import React from "react";
import "../styles/About.css";


const AboutPage = () => {
  return (
    <div className="about-container">
      <section className="about-section">
        <h2>About LinkUp</h2>
        <p>
          LinkUp is a community-driven platform designed to connect people through local events, collaborations, and shared resources. It bridges the gap between global networking and real-world community engagement by enabling users to discover nearby opportunities, form interest-based groups, and work together on projects. LinkUp offers intelligent event recommendations, collaboration matching, and activity summaries. Whether you're a student seeking teammates, a professional organizing events, or a local resident wanting to contribute, LinkUp makes collaboration simple, smart, and meaningful—empowering communities to grow together through technology.
        </p>
      </section>

      <hr className="about-divider" />

      <section className="about-section">
        <h2>Our Mission</h2>
        <p>
          At LinkUp, our mission is to strengthen community connections through technology. We aim to create a unified digital space where individuals can easily discover local events, find collaborators, and share resources that inspire real-world impact. With modern web technologies, LinkUp empowers students, professionals, and organizations to build meaningful relationships within their local ecosystems. Our focus is on promoting inclusivity, collaboration, and sustainability—encouraging people to engage, learn, and grow together. We believe that true progress begins when communities unite, and LinkUp serves as the bridge that makes this collaboration effortless and impactful.
        </p>
      </section>

      <hr className="about-divider" />

      <section className="about-section">
        <h2>Why Choose LinkUp?</h2>
        <p>
          LinkUp stands out as more than just a networking or event platform—it’s a complete ecosystem for local collaboration. Unlike traditional platforms that focus on global visibility, LinkUp emphasizes relevance, personalization, and community engagement. With features like event recommendations, collaboration matching, real-time updates, and resource sharing, it simplifies how individuals connect and work together. It ensures speed, scalability, and security. Whether you’re organizing an event, seeking partners, or exploring opportunities nearby, LinkUp offers a smarter, more connected, and community-focused way to engage and grow together.
        </p>
      </section>
    </div>
  );
};

export default AboutPage;
