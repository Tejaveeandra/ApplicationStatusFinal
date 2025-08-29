import React from "react";
import styles from "../ConformationPage/Success.module.css";
import pageicon from "../../../src/Asserts/image (1).jpeg";
import Statusbar from "../../Widgets/StatusBar/Statusbar";

const SuccessPage = ({ applicationNo, studentName, amount, campus, onBack, statusType = "sale" }) => {
  // Map statusType to Statusbar booleans (do not modify Statusbar itself)
  const isSold = statusType === "sale" || statusType === "confirmation";
  const isConfirmed = statusType === "confirmation";

  return (
    <div className={styles.root}>
      <div className={styles.paper}>
        {/* Status bar: Sale blue when sold, Confirm blue when confirmed */}
        <Statusbar isSold={isSold} isConfirmed={isConfirmed} showLabels={true} />
        
        <div className={styles.iconContainer}>
          <img src={pageicon} alt="Success Icon" className={styles.iconImage} />
        </div>

        {/* ✅ Show dynamic application number */}
        <h5 className={styles.title}>
          Application No: {applicationNo || "N/A"}
        </h5>

        <h6 className={styles.subtitle}>Update Successful</h6>
        <p className={styles.description}>
          Application Details Added Successfully
        </p>

        {/* ✅ Extra student info (optional) */}
        {studentName && <p className={styles.detail}>Student: {studentName}</p>}
        {amount && <p className={styles.detail}>Amount Paid: {amount}</p>}
        {campus && <p className={styles.detail}>Campus: {campus}</p>}

        <button
          className={styles.button}
          onClick={onBack || (() => console.log("Redirect to Application Status"))}
        >
          Back To Application Status
        </button>
      </div>
    </div>
  );
};

export default SuccessPage;