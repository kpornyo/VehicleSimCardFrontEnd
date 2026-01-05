import React, { FC, use, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { login } from "../../api/authService";
import ModalMessage from "Global/ModalMessage";
import { getUserRoles } from "utils/auth";

// interface LoginProps {
//   setModalMessage: (msg: string) => void;
// }

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [userName, setUserName] = React.useState<string>("");
  const [password, setPassword] = React.useState<string>("");
  const [modalMessag, setModalMessage] = useState("");
  const from =
    location.state?.from?.pathname && location.state.from.pathname !== "/"
      ? location.state.from.pathname
      : "/mainpage";

  const handleLogin = async () => {
    try {
      if (userName === "") {
        setModalMessage("User Name is required");
        return;
      } else if (password === "") {
        setModalMessage("Password is required");
        return;
      } else if (!userName || !password) {
        setModalMessage("Please enter user name and password");
        return;
      } else {
        // await login(userName, password);
        // navigate(from, { replace: true });


// const roles: string[] = data.roles; 

        await login(userName, password);               
        const roles = getUserRoles();
        if (location.state?.from) {
          navigate(location.state.from.pathname, { replace: true });
        } else if (roles.includes("admin")) {
          navigate("/admin", { replace: true });
          console .log(roles, "roles after login");
        } else if (roles.includes("editor")) {
          navigate("/editor", { replace: true });
        } else {
          navigate("/mainpage", { replace: true });
        }

        // const data = await login(userName, password);
        // const roles: string[] = data.roles;
        // if(roles.includes("admin")) {
        //   await login(userName, password);
        //   navigate("/admin", { replace: true });
        // }
        // else if(roles.includes("editor")) {
        //   await login(userName, password);
        //   navigate("/editor", { replace: true });
        // }
        // else {
        //   await login(userName, password);
        //   navigate("/mainpage", { replace: true });
        // }
      }
    } catch (err) {}
  };
  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <div className="flex  w-[520px] h-full items-center justify-center items-center mx-auto ">
        <div className="bg-white rounded shadow-md  w-[520px] h-[350px] boarder border-black ">
          <div className=" flex bg-blue-400 justify-center h-[60px] w-full items-center ">
            <h2 className="text-xl font-bold mb-4">
              Vechicle Sim Card Assignment
            </h2>
          </div>
          <div className="flex flex-row gap-x-2 mb-2 w-[520px] h-[250px]">
            <div className="border border-black w-[270px] m-1">
              <img src="" alt="" />
            </div>
            <div className="flex justify-center flex-col gap-y-2">
              <div className="gap-y-1 flex flex-col ">
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-700"
                >
                  User Name:
                </label>
                <input
                  type="email"
                  id="email"
                  className="block w-full border border-gray-500   "
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                />
              </div>
              <div className="">
                <label
                  htmlFor="password"
                  className="block text-sm font-medium text-gray-700"
                >
                  Password:
                </label>
                <input
                  type="password"
                  id="password"
                  className="mt-1 block w-full border border-gray-500  "
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              <div className="flex justify-end">
                <button
                  onClick={handleLogin}
                  className="bg-blue-500 text-white px-2 py-2 rounded hover:bg-blue-600 w-[70px] justify-end"
                >
                  Login
                </button>
              </div>
            </div>
          </div>
          <div className="w-full bg-blue-100 flex h-[40px] mb-0 "></div>
        </div>
      </div>
      {modalMessag && (
        <ModalMessage
          message={modalMessag}
          onClose={() => setModalMessage("")}
        />
      )}
    </div>
  );
};

export default Login;
