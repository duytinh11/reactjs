import Objects from "./Objects";
import Subjects from "./Subjects";

function Home() {
  return (
    <>
      {/* Phần đối tượng học viên */}
      <Objects />

      {/* Phần chương trình học */}
      <Subjects />
    </>
  );
}

export default Home;
