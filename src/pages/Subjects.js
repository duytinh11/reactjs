import { useEffect, useState } from "react";
import { Container, Row, Col, Card } from "react-bootstrap";

function Subjects() {
  const [subjects, setSubjects] = useState([]);

  useEffect(() => {
    fetch("/data/subjects.json")
      .then((res) => res.json())
      .then((data) => setSubjects(data));
  }, []);

  return (
    <Container className="py-5">
      <h3 className="text-center fw-bold mb-4">WHAT IS THE COURSE PROGRAM?</h3>
      <Row className="justify-content-center mb-4">
        {subjects.map((sub) => (
          <Col md={2} sm={4} xs={6} key={sub.id} className="mb-3 text-center">
            <Card className="border-0 bg-transparent">
              <Card.Img
                src={sub.image}
                alt={sub.subject}
                style={{ height: "80px", objectFit: "contain" }}
              />
              <Card.Body>
                <Card.Title className="fw-bold" style={{ fontSize: "14px" }}>
                  {sub.subject}
                </Card.Title>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
      <p className="text-center text-muted" style={{ maxWidth: "800px", margin: "0 auto" }}>
        With a program design that includes 04 semesters with many important technologies such as ReactJS,
        PHP, Python, .NET Core, Spring boot brings learners to the world of programming quickly, most
        effectively. After graduation, students are confident in front of employers with 4 project semesters
        with quality, practical products, students will definitely score points.
      </p>
    </Container>
  );
}

export default Subjects;
