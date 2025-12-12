"use client";
import { useState } from "react";
import * as Yup from "yup";
import SignupFormstep1 from "./Signup/step1";
import CreatePasswordPage from "./Signup/step2";
import AdminHomePage from "../../components/AdminHomePage";
import UserHomePage from "../../components/UserHomePage";
import Order from "../../components/Order";

import { useFormik } from "formik";
export default function Home() {
  const [step, setStep] = useState(1);
  function increseStep() {
    setStep(step + 1);
  }
  function decreaseStep() {
    setStep(step - 1);
  }
  const formik = useFormik({
    initialValues: {
      email: "",
      passwword: "",
      consfirmPassword: "",
    },
    validationSchema: Yup.object({
      email: Yup.string().email("Invalid email address").required("Required"),
      passwword: Yup.string().matches(
        /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/,
        "Invalid Password "
      ),
      confirmPassword: Yup.string()
        .oneOf([Yup.ref("password"), null], "Passwords do not match")
        .required("Confirm your password"),
    }),
    onSubmit: (values) => {
      console.log(values);
    },
  });
  return (
    <div>
      <AdminHomePage />
      <UserHomePage />
    </div>
  );
}
