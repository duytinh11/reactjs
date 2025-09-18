import { Container, Row, Col, Card } from "react-bootstrap";

function Products() {
  return (
    <Container className="py-5">
      <h2 className="fw-bold text-center mb-4">Our Products</h2>
      <Row>
        <Col md={4} className="mb-4">
          <Card className="h-100 shadow-sm">
            <Card.Body>
              <Card.Title className="fw-bold">Web Development Course</Card.Title>
              <Card.Text>
                Khóa học giúp bạn nắm vững HTML, CSS, JavaScript và ReactJS để xây dựng ứng dụng web hiện đại.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4} className="mb-4">
          <Card className="h-100 shadow-sm">
            <Card.Body>
              <Card.Title className="fw-bold">Mobile Development Course</Card.Title>
              <Card.Text>
                Học cách lập trình ứng dụng di động đa nền tảng với Flutter hoặc React Native.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4} className="mb-4">
          <Card className="h-100 shadow-sm">
            <Card.Body>
              <Card.Title className="fw-bold">Backend Development Course</Card.Title>
              <Card.Text>
                Tìm hiểu PHP, .NET Core, Spring Boot, Python để trở thành backend developer chuyên nghiệp.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default Products;
