import { UserProvider } from "@/context/userProvider";
import Button from "./shared/Button";
import Heading from "./shared/Heading";
import { useUser } from "@/hooks/useUser";

const Navbar = () => {
  const { isLogged, handleLogin } = useUser();
  return (
    <div className="flex flex-row justify-between bg-sky-400 rounded-t-xl items-center px-3 py-1.5 border-2">
      <h2 className="text-white font-medium">App</h2>
      {isLogged && <p>Welcome user!</p>}
      <Button
        className="bg-white text-blue-500"
        title={isLogged ? "Logout" : "Login"}
        onClick={handleLogin}
      />
    </div>
  );
};

const Dashboard = () => {
  const { isLogged } = useUser();
  return (
    <div>
      <h3 className="text-center mt-3 font-bold text-lg">
        {!isLogged
          ? "please login to acceess your dashboard"
          : "This is your Dashboard"}
      </h3>
    </div>
  );
};

export default function Authentication() {
  return (
    <div>
      <UserProvider>
        <Heading title="Authentication" />
        <div>
          <Navbar />
          <Dashboard />
        </div>
      </UserProvider>
    </div>
  );
}
