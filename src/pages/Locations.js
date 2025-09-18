import { Container, Row, Col, Card } from "react-bootstrap";

function Locations() {
  return (
    <Container className="py-5">
      <h2 className="fw-bold text-center mb-4">Our Locations</h2>
      <Row>
        <Col md={6} className="mb-4">
          <Card className="h-100 shadow-sm">
            <Card.Body>
              <Card.Title className="fw-bold">Hà Nội</Card.Title>
              <Card.Text>
                📍 Cổng số 1, Nhà E, Tòa nhà FPT Polytechnic, Trịnh Văn Bô, Xuân Phương, Hà Nội.  
                ☎ 0833 999 810
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6} className="mb-4">
          <Card className="h-100 shadow-sm">
            <Card.Body>
              <Card.Title className="fw-bold">Hồ Chí Minh</Card.Title>
              <Card.Text>
                📍 21 Bis Hậu Giang, Tân Sơn Nhất, TP HCM  
                📍 275 Nguyễn Văn Đậu, Bình Lợi Trung, TP HCM  
                ☎ 0834 999 810
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default Locations;
