import PracticeNavbar from "./PracticeNavbar";

export default function PracticePage() {
  return (
    <>
      <PracticeNavbar />
      <div className="pt-20 container mx-auto">
        <h1 className="text-3xl font-bold text-center text-[#70296A] mt-10">
          Welcome to the Practice Page
        </h1>
        <p className="text-center mt-4 text-gray-600">
          Here you can access test series and practice content.
        </p>
      </div>
    </>
  );
}
