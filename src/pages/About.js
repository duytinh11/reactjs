import { Container, Row, Col, Image } from "react-bootstrap";

function About() {
  return (
    <Container className="py-5">
      {/* Tiêu đề */}
      <h2 className="fw-bold text-center mb-4">Giới thiệu tổng quát về Aptech</h2>

      {/* Nội dung chính */}
      <Row className="mb-5">
        <Col md={12}>
          <p style={{ fontSize: "16px", lineHeight: "1.7" }}>
            Là đơn vị sáng lập Aptech Việt Nam, mang Aptech đến Việt Nam từ năm 1999, FPT Aptech có hơn 20 năm kinh nghiệm đào tạo lập trình viên quốc tế.
            FPT-Aptech đã trở thành sự lựa chọn ưu tiên của người học và nhà tuyển dụng. Trực thuộc tập đoàn FPT hàng đầu trong lĩnh vực CNTT, sinh viên theo học tại FPT Aptech sẽ yên tâm đạt được 3 mục tiêu lớn:
          </p>
          <ul style={{ fontSize: "16px", lineHeight: "1.7" }}>
            <li>Có nghề chuyên môn giỏi</li>
            <li>Có việc làm đúng nghề</li>
            <li>Có bằng đại học CNTT</li>
          </ul>

          <p style={{ fontSize: "16px", lineHeight: "1.7" }}>
            Không chỉ được học chương trình lập trình viên quốc tế ACCP Aptech mà còn được đào tạo song song chương trình thực tiễn của tập đoàn FPT:
          </p>
          <ul style={{ fontSize: "16px", lineHeight: "1.7" }}>
            <li>Thực tập làm việc On the job training</li>
            <li>Công nghệ ứng dụng tại doanh nghiệp</li>
          </ul>

          <p style={{ fontSize: "16px", lineHeight: "1.7" }}>
            Hệ thống Trung tâm Đào tạo Lập trình viên Quốc tế FPT-Aptech vinh dự là thành viên trong số hơn 3.200 trung tâm đào tạo theo chương trình Aptech Worldwide có mặt ở 52 quốc gia.
          </p>
        </Col>
      </Row>

      {/* Một phần phụ: Lịch sử, chứng nhận, ISO, quy trình */}
      <Row className="mb-5">
        <Col md={6}>
          <h5 className="fw-bold">Lịch sử & Thành tựu</h5>
          <p style={{ fontSize: "16px", lineHeight: "1.7" }}>
            Aptech Việt Nam được thành lập năm 1999 tại Hà Nội và TP. HCM. Khai trương những trung tâm đầu tiên.
            Đến nay, FPT Aptech đã có nhiều thành tựu:
          </p>
          <ul style={{ fontSize: "16px", lineHeight: "1.7" }}>
            <li>Chứng nhận ISO 9001:2000 (và các lần tái cấp sau này)</li>
            <li>Danh hiệu Top ICT Training tại Việt Nam nhiều năm liên tiếp</li>
            <li>Được công nhận quốc tế qua các chương trình và bằng cấp liên kết</li>
          </ul>
        </Col>
        <Col md={6}>
          <h5 className="fw-bold">Quy trình đào tạo</h5>
          <p style={{ fontSize: "16px", lineHeight: "1.7" }}>
            Các trung tâm Aptech tuân thủ quy trình đào tạo nghiêm ngặt, bao gồm quản lý giáo viên, tổ chức giảng dạy, quan hệ với sinh viên, hỗ trợ thực hành, workshop và giới thiệu việc làm, đảm bảo chất lượng đầu ra.
          </p>
        </Col>
      </Row>

      {/* Liên kết nhanh + thông tin liên hệ */}
      <Row className="mb-5">
        <Col md={4}>
          <h5 className="fw-bold">Liên kết nhanh</h5>
          <ul className="list-unstyled" style={{ fontSize: "16px", lineHeight: "1.7" }}>
            <li>Học lập trình</li>
            <li>Khóa học lập trình</li>
            <li>Ngôn ngữ lập trình</li>
            <li>Lập trình là gì</li>
            <li>Tutorial</li>
            <li>Ngành công nghệ thông tin</li>
          </ul>
        </Col>
        <Col md={4}>
          <h5 className="fw-bold">Liên hệ</h5>
          <p style={{ fontSize: "16px", lineHeight: "1.7" }}>
            <strong>FPT Aptech Hà Nội</strong><br/>
            Cổng số 1, Nhà E, Tòa nhà FPT Polytechnic, Trịnh Văn Bô, Xuân Phương, TP Hà Nội.<br/>
            Hotline: 0833 999 810 (HN)<br/>
            Email: aptech.fpt@fe.edu.vn
          </p>
          <p style={{ fontSize: "16px", lineHeight: "1.7" }}>
            <strong>FPT Aptech Hồ Chí Minh</strong><br/>
            21 Bis Hậu Giang, P. Tân Sơn Nhất, TP HCM <br/>
            275 Nguyễn Văn Đậu, P. Bình Lợi Trung, TP HCM <br/>
            Hotline: 0834 999 810 (HCM)
          </p>
        </Col>
        <Col md={4}>
          <h5 className="fw-bold">Fan Page</h5>
          <p style={{ fontSize: "16px", lineHeight: "1.7", fontStyle: "italic" }}>
            FPT Aptech - Hệ thống đào tạo Lập Trình Viên Quốc Tế
          </p>
        </Col>
      </Row>

      {/* Thêm hình ảnh minh họa nếu có */}
      <Row className="justify-content-center">
        <Col md={8}>
          <Image
            src="/image/history_aptech.jpg" // thay bằng ảnh phù hợp
            alt="Lịch sử Aptech"
            fluid
            className="rounded shadow-sm"
          />
        </Col>
      </Row>
    </Container>
  );
}

export default About;
