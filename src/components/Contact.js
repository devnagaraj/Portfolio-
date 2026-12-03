import React, { useState } from 'react';
import { Container, Row, Col, Card, Toast, ToastContainer } from 'react-bootstrap';

const CONTACT_INFO = {
  email: 'nagarajanabi07@gmail.com',
  phone: '+91 9791949700',
  location: 'Thanjavur, Tamilnadu',
};

const INITIAL_FORM = {
  name: '',
  email: '',
  message: '',
};

const API_URL = 'http://localhost:8080/api/contact';

const Contact = () => {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [validated, setValidated] = useState(false);
  const [show, setShow] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (show) setShow(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;

    if (form.checkValidity() === false) {
      e.stopPropagation();
      setValidated(true);
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          message: formData.message.trim(),
        }),
      });

      if (response.ok) {
        setShow(true);
        setFormData(INITIAL_FORM);
        setValidated(false);
      } else {
        alert(`Failed to send message (Status ${response.status}).`);
      }
    } catch (error) {
      console.error('Error connecting to backend:', error);
      alert('Backend server is not running on port 8080.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-5 bg-light">
      <Container>
        <Row className="g-4">
          <Col lg={5}>
            <h2 className="fw-bold mb-3">Get in Touch</h2>
            <p className="text-muted mb-4">
              Feel free to reach out for data analysis, AI/ML, or development opportunities.
            </p>

            <Card className="border-0 shadow-sm mb-3">
              <Card.Body>
                <div className="fw-semibold">Email</div>
                <div className="text-muted small">{CONTACT_INFO.email}</div>
              </Card.Body>
            </Card>

            <Card className="border-0 shadow-sm mb-3">
              <Card.Body>
                <div className="fw-semibold">Phone</div>
                <div className="text-muted small">{CONTACT_INFO.phone}</div>
              </Card.Body>
            </Card>

            <Card className="border-0 shadow-sm">
              <Card.Body>
                <div className="fw-semibold">Location</div>
                <div className="text-muted small">{CONTACT_INFO.location}</div>
              </Card.Body>
            </Card>
          </Col>

          <Col lg={7}>
            <Card className="border-0 shadow-sm p-3">
              <Card.Body>
                <h3 className="fw-bold mb-4">Send a Message</h3>
                <form
                  className={`row g-3 needs-validation ${validated ? 'was-validated' : ''}`}
                  noValidate
                  onSubmit={handleSubmit}
                >
                  <div className="col-12">
                    <label htmlFor="validationContactName" className="form-label">
                      Name
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="validationContactName"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                    <div className="valid-feedback">Looks good!</div>
                    <div className="invalid-feedback">Please enter your name.</div>
                  </div>

                  <div className="col-12">
                    <label htmlFor="validationContactEmail" className="form-label">
                      Email address
                    </label>
                    <input
                      type="email"
                      className="form-control"
                      id="validationContactEmail"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                    <div className="valid-feedback">Looks good!</div>
                    <div className="invalid-feedback">Please provide a valid email address.</div>
                  </div>

                  <div className="col-12">
                    <label htmlFor="validationContactMessage" className="form-label">
                      Message
                    </label>
                    <textarea
                      className="form-control"
                      id="validationContactMessage"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      required
                    />
                    <div className="valid-feedback">Looks good!</div>
                    <div className="invalid-feedback">Please enter a message.</div>
                  </div>

                  <div className="col-12">
                    <button
                      className="btn btn-dark w-100 rounded-pill py-2"
                      type="submit"
                      disabled={submitting}
                    >
                      {submitting ? 'Sending...' : 'Send Message'}
                    </button>

                    {show && (
                      <p className="text-success text-center fw-semibold mt-3 mb-0">
                        sent successfully
                      </p>
                    )}
                  </div>
                </form>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

      <ToastContainer position="top-end" className="p-3">
        <Toast onClose={() => setShow(false)} show={show} delay={3000} autohide>
          <Toast.Header>
            <strong className="me-auto">Portfolio</strong>
          </Toast.Header>
          <Toast.Body>Message sent</Toast.Body>
        </Toast>
      </ToastContainer>
    </section>
  );
};

export default Contact;