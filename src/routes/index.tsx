import React, { type ChangeEvent, useCallback, useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import classNames from "classnames";

export const Route = createFileRoute("/")({
  component: Login,
});

// NOTE: Assuming that there is already auth so this is just to mimic or a placeholder
function Login(): React.JSX.Element {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [loginInfo, setLoginInfo] = useState<{
    email: string;
    password: string;
  }>({
    email: "",
    password: "",
  });

  const handleOnChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      const { name, value } = event.target;
      setLoginInfo({
        ...loginInfo,
        [name]: value,
      });
    },
    [loginInfo],
  );

  const isDisabled =
    isLoading || (loginInfo.email === "" && loginInfo.password === "");

  const handleSignIn = useCallback(async () => {
    try {
      setIsLoading(true);
      navigate({
        to: "/dashboard",
      });
    } catch (error) {
      setIsLoading(false);
      setErrorMessage(
        "Login Unsuccesful. Please check your credentials and try again",
      );
    } finally {
      setIsLoading(false);
      setErrorMessage("");
    }
  }, [loginInfo]);

  return (
    <div className="h-screen flex flex-col">
      <div className="h-screen flex flex-col md:flex-row">
        {/* Left panel */}
        <div className="w-full flex-1 md:w-1/2 p-4 flex flex-col items-center justify-center">
          <h4 className="font-extrabold text-6xl text-center uppercase">
            Travel Destination Explorer
          </h4>
        </div>

        {/* Right panel */}
        <div className="w-full md:w-1/2 flex-2 md:flex-1 justify-center bg-main-theme items-center flex flex-col space-y-4 p-4">
          <form
            className="bg-white rounded-3xl p-6 sm:p-10 md:p-14 w-full max-w-[550px]"
            onSubmit={(e) => {
              e.preventDefault();
              e.stopPropagation();
              handleSignIn();
            }}
          >
            {!!errorMessage && (
              <div className="mb-4 text-red-500">{errorMessage}</div>
            )}
            <div className="font-semibold text-2xl text-gray-600 mb-4">
              Account Login
            </div>
            <div className="group mb-4 flex w-full rounded-xl border border-[#0b333f] px-3">
              <div className="w-full">
                <div className="relative">
                  <input
                    className="w-full border-none pt-8 pb-1 outline-none focus:border-none"
                    type="text"
                    name="email"
                    onChange={handleOnChange}
                    value={loginInfo.email}
                  />
                  <span
                    className={classNames(
                      "pointer-events-none absolute capitalize left-0 -translate-y-[50%] text-sm text-gray-400 duration-300 group-focus-within:top-[30%]",
                      loginInfo.email ? "top-[30%]" : "top-[50%]",
                    )}
                  >
                    email
                  </span>
                </div>
              </div>
            </div>

            <div className="group mb-4 flex w-full rounded-xl border border-[#0b333f] px-3">
              <div className="w-full">
                <div className="relative">
                  <input
                    className="w-full border-none pt-8 pb-1 outline-none focus:border-none"
                    type="password"
                    name="password"
                    onChange={handleOnChange}
                    value={loginInfo.password}
                  />
                  <span
                    className={classNames(
                      "pointer-events-none absolute left-0 capitalize -translate-y-[50%] text-sm text-gray-400 duration-300 group-focus-within:top-[30%]",
                      loginInfo.password ? "top-[30%]" : "top-[50%]",
                    )}
                  >
                    password
                  </span>
                </div>
              </div>
            </div>
            <button
              onClick={handleSignIn}
              disabled={isDisabled}
              className={classNames(
                "bg-secondary-theme text-center w-full rounded-lg py-2",
                isDisabled && "cursor-not-allowed opacity-50",
              )}
            >
              {isLoading ? "..." : "Login"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
