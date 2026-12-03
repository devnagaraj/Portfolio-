import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import resumePhoto from '../assets/resume photo.jpg';

const Resume = () => {
  return (
    <section id="resume" className="py-5 bg-light" style={{ minHeight: '100vh' }}>
      <Container className="py-4">
        <Row className="justify-content-center">
          <Col md={10} lg={8}>
            <div className="shadow rounded overflow-hidden bg-white border">
              <img
                src={resumePhoto}
                alt="Nagarajan E Resume"
                className="img-fluid w-100 d-block"
              />
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Resume;