import { useCallback, useEffect, useRef } from "react";
import { useState } from "react";

const App = () => {
  const [isCapital, setIsCapital] = useState(false);
  const [isSmall, setIsSmall] = useState(false);
  const [isNumber, setIsNumber] = useState(false);
  const [isCharacter, setIsCharacter] = useState(false);
  const [lengthOfPassword, setLengthOfPassword] = useState(4);
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const passchecker = (localPassword) => {
    if (isCapital && !/[A-Z]/.test(localPassword)) return false;
    if (isSmall && !/[a-z]/.test(localPassword)) return false;
    if (isNumber && !/[0-9]/.test(localPassword)) return false;
    if (isCharacter && !/[~`!@#$%^&*()_+:;?<>{}\[\]|\\]/.test(localPassword))
      return false;
    return true;
  };

  const passwordGen = useCallback(() => {
    let str = "";
    if (isCapital) {
      str += "ABCDEFGHIJKLOMNOPQRSTUVWXYZ";
    }
    if (isSmall) {
      str += "abcdefghijklmnopqrstuvwxyz";
    }
    if (isNumber) {
      str += "0123456789";
    }
    if (isCharacter) {
      str += "[~`!@#$%^&*()_+:;?<>{}[]|\\]";
    }

    if (!str) {
      setPassword("");
      return;
    }
    // console.log(str.length);

    let localPassword = "";
    let invalid = false;

    while (!invalid) {
      localPassword = "";
      for (let a = 0; a < lengthOfPassword; a++) {
        let random = Math.floor(Math.random() * str.length);
        // console.log(lengthOfPassword);
        localPassword += str.charAt(random);
        // console.log(`len${lengthOfPassword}`);
      }
      invalid = passchecker(localPassword);
    }
    setPassword(localPassword);
  }, [isCapital, isSmall, isNumber, isCharacter, lengthOfPassword]);

  const inputRef = useRef(null);

  const copyPasswordToClipboard = useCallback(async () => {
    let input = inputRef.current;
    // console.log(input.value);
    if (!input) return;

    try {
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(input.value);
        setMsg("copied!");
      }
    } catch (error) {
      setMsg("Copy not allowed");
    }
    input.select();
    input.setSelectionRange(0, input.value.length);
    setTimeout(() => {
      setMsg("");
    }, 2000);
  }, [password]);

  useEffect(() => {
    passwordGen();
  }, [isCapital, isSmall, isNumber, isCharacter, lengthOfPassword]);

  return (
    <div className="w-full lg:min-h-screen  bg-black">
      {/* main section */}
      <div
        className="w-full min-h-screen inset-0 z-0 flex flex-col items-center"
        style={{
          backgroundImage: `
          radial-gradient(circle at 50% 100%, rgba(70, 85, 110, 0.5) 0%, transparent 60%),
          radial-gradient(circle at 50% 100%, rgba(99, 102, 241, 0.4) 0%, transparent 70%),
          radial-gradient(circle at 50% 100%, rgba(181, 184, 208, 0.3) 0%, transparent 80%)
        `,
        }}
      >
        <div className="w-full lg:w-[60%] h-[90vh] flex flex-col justify-center items-center p-10 ">
          {/* Headsection of password gen web app */}
          <div className=" m-10 lg:w-[88%] overflow-hidden text-center ">
            <h3 className="poppins-bold bg-linear-to-tl from-slate-800 via-violet-500 to-zinc-400 bg-clip-text text-transparent text-shadow-md text-3xl md:text-4xl lg:text-5xl whitespace-nowrap">
              Password Generator
            </h3>
            <p className="font-bold text-sm md:text-lg poppins-bold text-violet-900 ">
              Generate strong and random passwords to keep your accounts safe
              online!
            </p>
          </div>

          {/* password Generator section */}
          <div className="w-full bg-white/12 backdrop-blur-2xl border-3 border-violet-100/20 rounded-3xl shadow-[0_8px_32px_0_rgba(31,38,135,0.37)]  p-6 flex flex-col  gap-5 ">
            
            {/* password and copy section */}
            <div className="flex w-full justify-center lg:justify-between items-center flex-wrap gap-3  ">
              <input
                className="w-90 lg:w-1/2 h-10 rounded-2xl bg-violet-50 p-5 font-bold"
                type="text"
                readOnly
                ref={inputRef}
                value={password}
              />
              {msg && (
                <p className="text-violet-200 bg-violet-950 p-2 rounded text-sm">
                  Click
                </p>
              )}
              <button
                className="bg-linear-to-bl from-slate-800 via-violet-500 to-zinc-400 poppins-extrabold shadow-2xs text-violet-200 p-2 rounded-2xl cursor-pointer active:scale-95"
                onClick={copyPasswordToClipboard}
              >
                COPY PASSWORD
              </button>
            </div>

            {/* password Length section */}
            <div className=" w-full flex flex-wrap gap-3 justify-center lg:justify-between items-center">
              <h6 className="text-lg poppins-bold lg:text-lg text-violet-100 w-fit self-center ">
                Password Length is: {lengthOfPassword}
              </h6>
              <input
                className="slider lg:w-1/2 "
                min={4}
                max={30}
                value={lengthOfPassword}
                type="range"
                onChange={(e) => {
                  setLengthOfPassword(Number(e.target.value));
                }}
              />
            </div>

            <div className="w-full flex flex-wrap items-center justify-between text-violet-100 gap-3  ">
              <h6 className="poppins-bold text-lg text-center w-full lg:w-fit">
                Characters Used:
              </h6>
              <div className="flex md:w-full lg:w-fit items-center justify-around gap-3 ">
                <label className=" flex gap-1.5 items-center poppins-semibold text-md md:text-lg cursor-pointer">
                  ABC
                  <input
                    type="checkbox"
                    checked={isCapital}
                    onChange={() => {
                      setIsCapital((prev) => !prev);
                    }}
                  />
                </label>
                <label className="flex gap-1.5 items-center poppins-semibold text-md md:text-lg cursor-pointer">
                  abc
                  <input
                    type="checkbox"
                    checked={isSmall}
                    onChange={() => {
                      setIsSmall((prev) => !prev);
                    }}
                  />
                </label>
                <label className=" flex gap-1.5 items-center poppins-semibold text-md md:text-lg cursor-pointer">
                  1234
                  <input
                    type="checkbox"
                    checked={isNumber}
                    onChange={() => {
                      setIsNumber((prev) => !prev);
                    }}
                  />
                </label>
                <label className=" flex gap-1.5 items-center poppins-semibold text-md md:text-lg cursor-pointer">
                  !@#$
                  <input
                    type="checkbox"
                    checked={isCharacter}
                    onChange={() => {
                      setIsCharacter((prev) => !prev);
                    }}
                  />
                </label>
              </div>
            </div>
                    {/* Repeat password generate */}
            <div className="justify-center w-full flex"> <button
                className="bg-linear-to-bl from-slate-800 via-violet-500 to-zinc-400 poppins-extrabold shadow-2xs text-violet-200 p-2 rounded-2xl cursor-pointer active:scale-95"
                onClick={passwordGen}
              >
                Generate Again
              </button></div>
          </div>
        </div>

        {/* footer */}
        <div className="w-full flex px-10 py-2.5 lg:h-14 bg-linear-to-tl from-slate-600 via-violet-500 to-zinc-500 shadow-2xs text-violet-200 justify-center lg:justify-between items-center grow  flex-col-reverse lg:flex-row">
          <h6 className="text-violet-100 poppins-bold text-lg whitespace-nowrap">
            &copy; 2026{" "}
            <a href="https://www.instagram.com/ak.pathan.08/ ">Deenovate</a>.
            All Rights Reserved.
          </h6>
          {/* icons */}
          <div className="flex gap-3 ">
            <a
              href="https://github.com/PathanAnishkhan01"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="ri-github-fill text-2xl cursor-pointer text-violet-100 hover:text-violet-950 transition"></i>
            </a>
            <a
              href="https://www.instagram.com/ak.pathan.08/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="ri-instagram-line text-2xl  cursor-pointer text-violet-100 hover:text-violet-950 transition"></i>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
