import { Container, Row, Col } from "react-bootstrap";

function Footer() {
  return (
    <footer style={{ backgroundColor: "#f15a29" }} className="text-white pt-5 pb-4">
      <Container>
        <Row>
          {/* Giới thiệu */}
          <Col md={3} className="mb-4">
            <h6 className="fw-bold text-uppercase mb-3">Giới thiệu</h6>
            <p style={{ fontSize: "14px", lineHeight: "1.6" }}>
              FPT Aptech có hơn 26 năm kinh nghiệm đào tạo lập trình viên quốc tế tại Việt Nam,
              và luôn là sự lựa chọn ưu tiên của các sinh viên và nhà tuyển dụng.
            </p>
          </Col>

          {/* Liên kết nhanh */}
          <Col md={3} className="mb-4">
            <h6 className="fw-bold text-uppercase mb-3">Liên kết nhanh</h6>
            <ul className="list-unstyled" style={{ fontSize: "14px" }}>
              <li>Học lập trình</li>
              <li>Khóa học lập trình</li>
              <li>Ngôn ngữ lập trình</li>
              <li>Lập trình là gì</li>
              <li>Tutorial</li>
              <li>Ngành công nghệ thông tin</li>
            </ul>
          </Col>

          {/* Liên hệ */}
          <Col md={3} className="mb-4">
            <h6 className="fw-bold text-uppercase mb-3">Liên hệ</h6>
            <p className="mb-1 fw-bold">FPT Aptech Hà Nội</p>
            <p style={{ fontSize: "14px" }}>
              📍 Cổng số 1, Nhà E, Tòa nhà FPT Polytechnic, Trịnh Văn Bô,
              Phường Xuân Phương, TP Hà Nội
            </p>

            <p className="mb-1 fw-bold">FPT Aptech Hồ Chí Minh</p>
            <p style={{ fontSize: "14px" }}>
              📍 21 Bis Hậu Giang, Phường Tân Sơn Nhất, TP HCM <br />
              📍 275 Nguyễn Văn Đậu, Phường Bình Lợi Trung, TP HCM
            </p>

            <p className="fw-bold mb-1">Hotline</p>
            <p style={{ fontSize: "14px" }}>
              ☎ 0833 999 810 (HN) - 0834 999 810 (HCM)
            </p>

            <p className="fw-bold mb-1">Email</p>
            <p style={{ fontSize: "14px" }}>✉ aptech.fpt@fe.edu.vn</p>
          </Col>

          {/* Fanpage */}
          <Col md={3} className="mb-4">
            <h6 className="fw-bold text-uppercase mb-3">Fan Page</h6>
            <p style={{ fontSize: "14px" }}>
              <em>FPT Aptech - Hệ thống đào tạo Lập Trình Viên Quốc Tế</em>
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
}

export default Footer;
