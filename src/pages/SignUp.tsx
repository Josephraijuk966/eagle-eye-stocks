
import SignUpForm from "@/components/Auth/SignUpForm";
import Navbar from "@/components/Navigation/Navbar";

const SignUp = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="container mx-auto px-4 py-8 flex justify-center items-center min-h-[calc(100vh-64px)]">
        <SignUpForm />
      </main>
    </div>
  );
};

export default SignUp;
