"use client"
import LoginStep1 from "./LoginStep1";
import VeritfyPassword   from "./VeritfyPassword";
import PasswordVerifyPage from "./Forgotpassword";
import { useState } from "react";

const LoginPage = () => {
  const [step, setStep,] = useState(1);
  function increseStep() { 
    setStep(step + 1);
  }
  function decreaseStep() {
    setStep(step - 1);
  }
  
  return (
    <div>
    {step === 1 && <LoginStep1 next={increseStep} />}
    {step === 2 && <VeritfyPassword back={decreaseStep} />} 
    <PasswordVerifyPage/>
  </div>

  )
  

};

export default LoginPage; 