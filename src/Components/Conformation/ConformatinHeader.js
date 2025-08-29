import React, { useState } from "react";
import { Tabs, Tab } from "@mui/material";
import styles from "../Conformation/ConformationHeader.module.css"; // ⬅️ import CSS module
import PaymentInformation from "../Conformation/PaymentInformation/PaymentInformation";
import StudentInformation from "../Conformation/StudentInformation/StudentInformation";
import ProgressHeader from "../../Widgets/ProgressHeader/ProgressHeader";
import SuccessPage from "../ConformationPage/SuccessPage";

const ConformationHeader = ({ onStepChange,onSuccess, applicationData = {}, saleData = null }) => {
  const [step, setStep] = useState(0);
  const [isStudentInfoCompleted, setIsStudentInfoCompleted] = useState(false);
  const [studentInfoValues, setStudentInfoValues] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const totalSteps = 2;
  const updateStep = (newStep) => {
    setStep(newStep);
    if (onStepChange) {
      onStepChange(newStep); // 🔥 emit to parent
    }
  };

  const handleChange = (_e, newValue) => {
    if (newValue === 0) {
      setStep(0);
      return;
    }
    if (newValue === 1) return; // prevent clicking directly
  };

  const handlePaymentSubmit = (paymentValues) => {
    const combinedConfirmation = {
      studentInformation: studentInfoValues || {},
      paymentInformation: paymentValues || {},
    };
    console.log("Confirmation Data (Student + Payment):", combinedConfirmation);
    setShowSuccess(true);
    if (onSuccess) {
      onSuccess(combinedConfirmation);
    }
  };

  if (showSuccess) {
    return (
      <SuccessPage
        applicationNo={applicationData.applicationNo || "N/A"}
        studentName={applicationData.studentName || "N/A"}
        amount={applicationData.amount || "N/A"}
        campus={applicationData.campus || "N/A"}
        onBack={() => setShowSuccess(false)}
        statusType="confirmation"
      />
    );
  }

  return (
    <div className={styles.stepper_container}>
      {/* Progress Header */}
      {/* <ProgressHeader step={step} totalSteps={totalSteps} /> */}

      {/* Tabs */}
      <Tabs
        value={step}
        onChange={handleChange}
        variant="fullWidth"
        className={styles.tabs_root}
      >
        <Tab
         onClick={() => updateStep(0)}
          label={
            <div
              className={`${styles.tab_label} ${
                step === 0 ? styles.active : step > 0 ? styles.completed : ""
              }`}
            >
              <div
                className={`${styles.tab_circle} ${
                  step === 0 ? styles.active : step > 0 ? styles.completed : ""
                }`}
              >
                1
              </div>
              Student Information
            </div>
          }
          className={`${styles.tab_item} ${styles.left} ${
            step === 0 ? styles.active : step > 0 ? styles.completed : ""
          }`}
        />

        <Tab
          label={
            <div
              className={`${styles.tab_label} ${
                step === 1 ? styles.active : ""
              } ${!isStudentInfoCompleted ? styles.disabled : ""}`}
            >
              <div
                className={`${styles.tab_circle} ${
                  step === 1 ? styles.active : ""
                }`}
              >
                2
              </div>
              Payment Information
            </div>
          }
          className={`${styles.tab_item} ${styles.right} ${
            step === 1 ? styles.active : ""
          } ${!isStudentInfoCompleted ? styles.disabled : ""}`}
        />
      </Tabs>

      {/* Tab Content */}
      <div>
        {step === 0 && (
          <StudentInformation
            saleData={saleData}
            onNext={(vals) => {
              setStudentInfoValues(vals);
              setIsStudentInfoCompleted(true);
              setStep(1);
              updateStep(1);
            }}
          />
        )}
        {step === 1 && isStudentInfoCompleted && (
          <PaymentInformation onSubmit={handlePaymentSubmit} />
        )}
      </div>
    </div>
  );
};

export default ConformationHeader;
