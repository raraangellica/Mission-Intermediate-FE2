import LoginForm from "../templates/LoginForm";

const Login = () => {
  return (
    <main className="min-h-screen w-full bg-[url('/public/images/BgLogin.jpg')] bg-cover bg-center bg-no-repeat flex items-center justify-center">
      <LoginForm />
    </main>
  );
};

export default Login;
