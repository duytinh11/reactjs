import { useEffect, useState } from "react";
import { Container, Row, Col, Card } from "react-bootstrap";

function Objects() {
  const [objects, setObjects] = useState([]);

  useEffect(() => {
    fetch("/data/objects.json")
      .then((res) => res.json())
      .then((data) => setObjects(data));
  }, []);

  return (
    <Container className="py-5">
      <h3 className="text-center fw-bold mb-4">
        SHOULD WHO LEARN PROGRAMMING IN FPT APTECH?
      </h3>
      <Row>
        {objects.map((obj) => (
          <Col md={4} key={obj.id} className="mb-4">
            <Card className="h-100 shadow-sm">
              <Card.Img
                variant="top"
                src={obj.image}
                style={{ height: "220px", objectFit: "cover" }}
              />
              <Card.Body className="text-center">
                <Card.Title className="fw-bold text-primary text-uppercase">
                  {obj.title}
                </Card.Title>
                <Card.Text style={{ fontSize: "14px" }}>{obj.description}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default Objects;
