import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const About = () => {
  return (
    <section id="about" className="py-5 bg-light" style={{ minHeight: '100vh' }}>
      <Container className="py-4">
        <Row className="justify-content-center">
          <Col md={10} lg={8}>
            <div className="mb-5">
              <h2 className="fw-bold mb-3">My Journey</h2>
              <p className="text-muted fs-5" style={{ lineHeight: '1.7' }}>
                I'm a Data Analyst and AI/ML Developer with a passion for transforming raw data 
                into actionable business insights and building intelligent, scalable applications. 
                I am currently open to entry-level opportunities and collaborations in Data Analysis, 
                Data Science, and AI/ML Application Development.
              </p>
              <p className="text-muted fs-5" style={{ lineHeight: '1.7' }}>
                With hands-on experience in Python, SQL, Power BI, and Generative AI frameworks 
                like LangChain and RAG, I enjoy bridging the gap between complex analytical models 
                and clean, user-friendly interfaces. Outside of building data pipelines and dashboards, 
                I actively explore agentic AI workflows and contribute to projects on GitHub.
              </p>
            </div>

            <div>
              <h2 className="fw-bold mb-3">Education & Certifications</h2>
              <p className="text-muted fs-5" style={{ lineHeight: '1.7' }}>
                I am Graduate as a Bachelor of Technology (B.Tech) in Computer Science and Engineering 
                with a specialization in Artificial Intelligence & Machine Learning from SRM Institute 
                of Science and Technology, Tiruchirappalli (2022–2026) with a CGPA of 7.4.
              </p>
              <p className="text-muted fs-5" style={{ lineHeight: '1.7' }}>
                My technical foundation spans statistical analysis, ETL pipelines, deep learning, 
                and full-stack web development using React.js and Node.js. I hold certifications in 
                <strong> Data Analysis with Python (IBM)</strong>, 
                <strong> AWS Academy Cloud Foundations</strong>, 
                <strong> Docker, Kubernetes & OpenShift (IBM/Coursera)</strong>, and 
                <strong> MongoDB Database Management</strong>.
              </p>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default About;