import { Container, Form, Button } from "react-bootstrap";

function Booking() {
  return (
    <Container className="py-5">
      <h2 className="fw-bold text-center mb-4">Booking</h2>
      <p className="text-center mb-4">
        Đăng ký tư vấn khóa học bằng cách điền thông tin bên dưới.
      </p>
      <Form style={{ maxWidth: "600px", margin: "0 auto" }}>
        <Form.Group className="mb-3">
          <Form.Label>Họ và tên</Form.Label>
          <Form.Control type="text" placeholder="Nhập họ và tên" />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Email</Form.Label>
          <Form.Control type="email" placeholder="Nhập email" />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Số điện thoại</Form.Label>
          <Form.Control type="tel" placeholder="Nhập số điện thoại" />
        </Form.Group>
        <Button variant="warning" type="submit" className="w-100 fw-bold">
          Đăng ký ngay
        </Button>
      </Form>
    </Container>
  );
}

export default Booking;
