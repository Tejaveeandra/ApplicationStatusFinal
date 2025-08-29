
import React, { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Button } from "@mui/material";
import { Formik, Form } from "formik";
import ArrowBack from "@mui/icons-material/ArrowBack";
import StatusSelector from "../../../Widgets/StatusSelector/StatusSelector";
import ProgressHeader from "../../../Widgets/ProgressHeader/ProgressHeader";
import StepperTabs from "../../../Widgets/StepperTabs/StepperTabs";
import GeneralInfoSection from "../../GeneralInfoSection/GeneralInfoSection";
import ConcessionInfoSection from "../../Concession/ConcessionInfoSection";
import AddressInfoSection from "../../AddressInfoSection/AddressInfoSection";
import PaymentInfoSection from "../../PaymentInfoSection/PaymentInfoSection";
import ConfirmationHeader from "../../Conformation/ConformatinHeader";
import Damaged from "../../Damaged/Damaged"; // Added import for Damaged component
import SuccessPage from "../../ConformationPage/SuccessPage";
import StatusHeader from "../../Conformation/StatusHeader/StatusHeader";
import backButton from "../../../Asserts/ApplicationStatus/backArrow.png";
import "./ApplicationStatusForm.css";

const StatusDetails = ({ status }) => {
  const details = {
    Confirmation: [],
    Damaged: [],
  };

  return (
    <div className="status-details">
      <h3>{status} Details</h3>
      <ul>
        {details[status]?.map((item, index) => (
          <li key={index}>
            <strong>{item.label}:</strong> {item.value}
          </li>
        ))}
      </ul>
    </div>
  );
};

const ApplicationStatusForm = ({ onBack, initialData = {} }) => {
  const navigate = useNavigate();
  const { applicationNo, status } = useParams();
  const [activeStep, setActiveStep] = useState(0);
  const [activeConfirmationStep, setActiveConfirmationStep] = useState(0);
  const [selectedStatus, setSelectedStatus] = useState("");
  const [showCouponModal, setShowCouponModal] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [couponDetails, setCouponDetails] = useState({ mobile: "", code: "" });
  const [saleData, setSaleData] = useState(null);
  const steps = [
    "General Information",
    "Concession Information",
    "Address Information",
    "Payment Information",
  ];

  const defaultInitialValues = {
    status: "",
    additionalCourseFee: "",
    scoreAppNo: "",
    marks: "",
    camp: "",
    admissionReferredBy: { name: "" },
    siblingInformation: [{ fullName: "", relationType: "", class: "", schoolName: "", gender: "" }],
    category: "SSC",
    htNo: "",
    aadhaar: "",
    appType: "Camp",
    appFee: "",
    surname: "",
    studentName: "",
    fatherName: "",
    occupation: "",
    phoneNumber: "",
    studentType: "",
    dob: "",
    gender: "Male",
    joinedCampus: "",
    city: "",
    joinInto: "",
    course: "",
    courseBatch: "",
    courseDates: "",
    fee: "",
    schoolState: "",
    schoolDistrict: "",
    schoolType: "",
    schoolName: "",
    totalFee: "",
    yearConcession1st: "",
    yearConcession2nd: "",
    yearConcession3rd: "",
    givenBy: "",
    description: "",
    authorizedBy: "",
    reason: "",
    concessionWritten: "",
    couponMobile: "",
    couponCode: "",
    doorNo: "",
    street: "",
    landmark: "",
    area: "",
    pincode: "",
    district: "",
    mandal: "",
    payMode: "Cash",
    paymentDate: "",
    amount: "",
    prePrintedReceiptNo: "",
    appFeeReceived: false,
    appFeePayMode: "Cash",
    appFeePayDate: "",
    appFeeAmount: "",
    appFeeReceiptNo: "",
    applicationNo: initialData.applicationNo || applicationNo || "257000006", // Added for Damaged
    zoneName: "",
    campusName: "",
    proName: "",
    dgmName: "",
  };

  const initialValues = useMemo(() => ({
    ...defaultInitialValues,
    ...initialData,
    htNo: initialData.applicationNo || initialData.htNo || "",
    joinedCampus: initialData.campus || initialData.joinedCampus || "",
    district: initialData.zone || initialData.district || "",
  }), [defaultInitialValues, initialData]);

  useEffect(() => {
    if (status) {
      const normalized = status.charAt(0).toUpperCase() + status.slice(1).toLowerCase();
      if (["Sale", "Confirmation", "Damaged"].includes(normalized)) {
        setSelectedStatus(normalized);
      }
    }
  }, [status]);

  const validate = (values) => {
    const errors = {};
    if (activeStep === 0 && selectedStatus === "Sale") {
      if (!values.htNo) errors.htNo = "HT No is required";
      if (!values.studentName) errors.studentName = "Student Name is required";
      if (!values.phoneNumber) {
        errors.phoneNumber = "Phone Number is required";
      } else if (!/^\d{10}$/.test(String(values.phoneNumber))) {
        errors.phoneNumber = "Phone number must be 10 digits";
      }
      if (!values.category) errors.category = "Category is required";
      if (!values.appType) errors.appType = "App Type is required";
      if (!values.studentType) errors.studentType = "Student Type is required";
      if (!values.gender) errors.gender = "Gender is required";
      if (!values.aadhaar) {
        errors.aadhaar = "Aadhaar Card No is required";
      } else if (!/^\d{12}$/.test(String(values.aadhaar))) {
        errors.aadhaar = "Aadhaar Card No must be exactly 12 digits";
      }
      if (!values.dob) {
        errors.dob = "Date of Birth is required";
      } else {
        const today = new Date();
        const dobDate = new Date(values.dob);
        const threeYearsAgo = new Date();
        threeYearsAgo.setFullYear(today.getFullYear() - 3);
        if (dobDate > today) {
          errors.dob = "DOB cannot be a future date";
        } else if (dobDate > threeYearsAgo) {
          errors.dob = "Student must be at least 3 years old";
        }
      }
      if (!values.joinedCampus) errors.joinedCampus = "Joined Campus is required";
      if (!values.joinInto) errors.joinInto = "Join Into is required";
      if (!values.course) errors.course = "Course is required";
      if (!values.courseBatch) errors.courseBatch = "Course Batch is required";
      if (!values.courseDates) errors.courseDates = "Course Dates is required";
      if (!values.schoolState) errors.schoolState = "School State is required";
      if (!values.schoolDistrict) errors.schoolDistrict = "School District is required";
      if (!values.schoolType) errors.schoolType = "School Type is required";
    }
    if (activeStep === 1 && selectedStatus === "Sale") {
      const c1 = values.yearConcession1st;
      const c2 = values.yearConcession2nd;
      const c3 = values.yearConcession3rd;
      const isProvided = (v) => v !== undefined && String(v).trim() !== "";
      const isNumeric = (v) => !isNaN(Number(v));
      const anyConcession = [c1, c2, c3].some((v) => isProvided(v) && Number(v) > 0);

      // Base numeric validation when user types anything
      [
        { key: "yearConcession1st", label: "1st Year Concession" },
        { key: "yearConcession2nd", label: "2nd Year Concession" },
        { key: "yearConcession3rd", label: "3rd Year Concession" },
      ].forEach((f) => {
        const val = values[f.key];
        if (isProvided(val) && !isNumeric(val)) {
          errors[f.key] = "Amount must be numeric";
        }
      });

      if (anyConcession) {
        // Numeric checks only for fields that are provided
        if (isProvided(c1) && !isNumeric(c1)) errors.yearConcession1st = "Amount must be numeric";
        if (isProvided(c2) && !isNumeric(c2)) errors.yearConcession2nd = "Amount must be numeric";
        if (isProvided(c3) && !isNumeric(c3)) errors.yearConcession3rd = "Amount must be numeric";

        // Given By and Authorized By mandatory when concession provided
        if (!values.givenBy) errors.givenBy = "Given By is required when concession is applied";
        if (!values.authorizedBy) errors.authorizedBy = "Authorized By is required when concession is applied";

        // Reason required when concession applied
        if (!values.reason) errors.reason = "Reason is required when concession is applied";

        // Concession Written toggle required when concession applied
        if (!values.concessionWritten || (values.concessionWritten !== "yes" && values.concessionWritten !== "no")) {
          errors.concessionWritten = "Please select Yes or No";
        }

        // Total concession must not exceed applicable fee
        const totalApplicable = Number(values.totalFee || values.fee || 0);
        const totalConcession = Number(c1 || 0) + Number(c2 || 0) + Number(c3 || 0);
        if (totalApplicable > 0 && totalConcession > totalApplicable) {
          const msg = "Total concession cannot exceed total fee";
          errors.yearConcession1st = errors.yearConcession1st || msg;
          errors.yearConcession2nd = errors.yearConcession2nd || msg;
          errors.yearConcession3rd = errors.yearConcession3rd || msg;
        }
      }
    }
    if (activeStep === 2 && selectedStatus === "Sale") {
      if (!values.doorNo) errors.doorNo = "Door No is required";
      if (!values.street) errors.street = "Street is required";
      if (!values.area) errors.area = "Area is required";
      if (!values.pincode) errors.pincode = "Pincode is required";
      if (!values.district) errors.district = "District is required";
      if (!values.mandal) errors.mandal = "Mandal is required";
      if (!values.city) errors.city = "City is required";
    }
    if (activeStep === 3 && selectedStatus === "Sale") {
      if (!values.payMode) errors.payMode = "Payment Mode is required";
      if (!values.paymentDate) {
        errors.paymentDate = "Payment Date is required";
      } else {
        const payDate = new Date(values.paymentDate);
        const today = new Date();
        if (payDate > today) {
          errors.paymentDate = "Payment date cannot be in the future";
        }
      }
      if (values.amount === undefined || values.amount === "") {
        errors.amount = "Amount is required";
      } else if (isNaN(Number(values.amount))) {
        errors.amount = "Amount must be numeric";
      }
      if (values.appFeeReceived) {
        if (!values.appFeePayMode) errors.appFeePayMode = "Application Fee Pay Mode is required";
        if (!values.appFeePayDate) errors.appFeePayDate = "Application Fee Pay Date is required";
        if (!values.appFeeAmount) errors.appFeeAmount = "Application Fee Amount is required";
      }
    }
    if (selectedStatus === "Damaged") {
      if (!values.zoneName) errors.zoneName = "Zone Name is required";
      if (!values.campusName) errors.campusName = "Campus Name is required";
      if (!values.proName) errors.proName = "Pro Name is required";
      if (!values.dgmName) errors.dgmName = "DGM Name is required";
      if (!values.status) errors.status = "Status is required";
      if (!values.reason) errors.reason = "Reason is required";
    }
    return errors;
  };

  const isPaymentStepReady = (values) => {
    if (selectedStatus !== "Sale") return false;
    if (!values.payMode) return false;
    if (!values.paymentDate) return false;
    const payDate = new Date(values.paymentDate);
    if (payDate > new Date()) return false;
    if (values.amount === undefined || values.amount === "") return false;
    if (isNaN(Number(values.amount))) return false;
    return true;
  };

  const getStepFields = (step, status) => {
    let allFields = [];
    if (status === "Sale") {
      switch (step) {
        case 0:
          allFields = [
            { label: "Category", name: "category", type: "radio", options: ["SSC", "Other"] },
            { label: "HT No", name: "htNo", placeholder: "Enter HT No" },
            { label: "Aadhaar Card No", name: "aadhaar", placeholder: "Enter Aadhaar" },
            { label: "App Type", name: "appType", type: "select", options: ["Camp"] },
            { label: "App Fee", name: "appFee", type: "number", placeholder: "Enter Fee" },
            { label: "Surname", name: "surname", placeholder: "Enter Surname" },
            { label: "Student Name", name: "studentName", placeholder: "Enter Name" },
            { label: "Father Name", name: "fatherName", placeholder: "Enter Father Name" },
            { label: "Occupation", name: "occupation", placeholder: "Enter Occupation" },
            { label: "Phone Number", name: "phoneNumber", placeholder: "Enter Phone" },
            { label: "Student Type", name: "studentType", type: "select", options: ["Regular", "Private", "Distance"] },
            { label: "Date of Birth", name: "dob", type: "date" },
            { label: "Gender", name: "gender", type: "radio", options: ["Male", "Female"] },
            { label: "Joined Campus", name: "joinedCampus", type: "select", options: ["Hyderabad", "Bangalore", "Chennai"] },
            { label: "City", name: "city", placeholder: "Enter City" },
            { label: "Join Into", name: "joinInto", type: "select", options: ["10th", "Intermediate", "Degree"] },
            { label: "Course", name: "course", type: "select", options: ["Maths", "Science", "Commerce"] },
            { label: "Course Batch", name: "courseBatch", type: "select", options: ["Morning", "Evening"] },
            { label: "Course Dates", name: "courseDates", type: "date" },
            { label: "Fee", name: "fee", type: "number", placeholder: "Enter Fee" },
            { label: "School State", name: "schoolState", type: "select", options: ["Telangana", "AP", "Karnataka"] },
            { label: "School District", name: "schoolDistrict", type: "select", options: ["Hyderabad", "Vizag", "Bangalore"] },
            { label: "School Type", name: "schoolType", type: "select", options: ["SSC", "CBSE", "ICSE"] },
            { label: "School Name", name: "schoolName", placeholder: "Enter School Name" },
            { label: "Total Fee", name: "totalFee", type: "number", placeholder: "Enter Total Fee" },
            { label: "Additional Course Fee", name: "additionalCourseFee", placeholder: "Enter Fee" },
            { label: "Score App No", name: "scoreAppNo", placeholder: "Enter Score App No" },
            { label: "Marks", name: "marks", placeholder: "Enter Marks" },
            { label: "Admission Referred By", name: "admissionReferredBy.name", placeholder: "Enter Name" },
            { label: "Quota", name: "camp", type: "select", options: ["", "SC", "ST", "BC", "OC"] },
            { label: "Sibling Information", name: "siblingInformation", type: "custom" },
          ];
          break;
        case 1:
          allFields = [
            { label: "1st Year Concession", name: "yearConcession1st", placeholder: "Enter 1st Year Concession" },
            { label: "2nd Year Concession", name: "yearConcession2nd", placeholder: "Enter 2nd Year Concession" },
            { label: "3rd Year Concession", name: "yearConcession3rd", placeholder: "Enter 3rd Year Concession" },
            { label: "Given By", name: "givenBy", placeholder: "Enter Given By" },
            { label: "Description", name: "description", placeholder: "Enter Description" },
            { label: "Authorized By", name: "authorizedBy", placeholder: "Enter Authorized By" },
            { label: "Concession Written on Application", name: "concessionWritten", type: "radio", options: ["Yes", "No"] },
            { label: "Reason", name: "reason", type: "select", options: ["", "MLA", "Merit", "Employee", "Other"] },
          ];
          break;
        case 2:
          allFields = [
            { label: "Door No", name: "doorNo", placeholder: "Enter Door No" },
            { label: "Street", name: "street", placeholder: "Enter Street" },
            { label: "Landmark", name: "landmark", placeholder: "Enter Landmark" },
            { label: "Area", name: "area", placeholder: "Enter Area" },
            { label: "Pincode", name: "pincode", placeholder: "Enter Pincode" },
            { label: "District", name: "district", type: "select", options: ["Hyderabad", "Vizag", "Bangalore"] },
            { label: "Mandal", name: "mandal", type: "select", options: ["Hyderabad", "Vizag", "Bangalore"] },
            { label: "City", name: "city", type: "select", options: ["Hyderabad", "Vizag", "Bangalore"] },
          ];
          break;
        case 3:
          allFields = [
            { label: "Application Fee Pay Mode", name: "payMode", type: "custom" },
            { label: "Application Fee Received", name: "appFeeReceived", type: "checkbox" },
            { label: "Application Fee Pay Date", name: "paymentDate", placeholder: "Select Payment Date", type: "date" },
            { label: "Application Fee Amount", name: "amount", placeholder: "Enter Amount", type: "number" },
            { label: "Pre Printed Receipt No", name: "prePrintedReceiptNo", placeholder: "Enter Receipt No" },
            { label: "Pay Mode", name: "appFeePayMode", type: "custom" },
            { label: "Application Fee Pay Date", name: "appFeePayDate", placeholder: "Select Pay Date", type: "date" },
            { label: "Application Fee Amount", name: "appFeeAmount", placeholder: "Enter Amount", type: "number" },
            { label: "Pre Printed Receipt No", name: "appFeeReceiptNo", placeholder: "Enter Receipt No" },
          ];
          break;
        default:
          allFields = [];
      }
    }
    const groupedFields = [];
    for (let i = 0; i < allFields.length; i += 3) {
      groupedFields.push(allFields.slice(i, i + 3));
    }
    while (groupedFields.length < 4) {
      groupedFields.push([]);
    }
    return groupedFields;
  };

  const handleNext = (values, setFieldValue, validateForm, setTouched) => {
    validateForm().then((errors) => {
      if (Object.keys(errors).length === 0) {
        if (activeStep === 1) {
          setFieldValue("couponMobile", couponDetails.mobile);
          setFieldValue("couponCode", couponDetails.code);
        }
        if (activeStep < steps.length - 1) {
          setActiveStep((prev) => prev + 1);
        } // Do not auto-switch to Confirmation on last step
      } else {
        const touchedFields = {};
        Object.keys(errors).forEach((field) => {
          touchedFields[field] = true;
          if (field.includes("siblingInformation")) {
            const match = field.match(/siblingInformation\[(\d+)\]\.(\w+)/);
            if (match) {
              const [, index, subField] = match;
              if (!touchedFields.siblingInformation) touchedFields.siblingInformation = [];
              if (!touchedFields.siblingInformation[index]) touchedFields.siblingInformation[index] = {};
              touchedFields.siblingInformation[index][subField] = true;
            }
          }
        });
        setTouched(touchedFields);
      }
    });
  };

  const handleBack = () => {
    navigate('/application');
  };
  
const handleSubmit = (values) => {
    console.log("Sale Form Submitted:", values);
    setSaleData(values);
    setSelectedStatus("Confirmation");  
  };


  const handleCouponSubmit = (setFieldValue) => {
    if (!/^\d{10}$/.test(String(couponDetails.mobile || ""))) {
      alert("Enter a valid 10 digit mobile number");
      return;
    }
    if (!couponDetails.code || String(couponDetails.code).trim() === "") {
      alert("Enter a valid coupon code");
      return;
    }
    setFieldValue("couponMobile", couponDetails.mobile);
    setFieldValue("couponCode", couponDetails.code);
    console.log("Applied Coupon:", couponDetails);
    setShowCouponModal(false);
  };

  const handleStepChange = (step) => {
    if (step <= activeStep) {
      setActiveStep(step);
    }
  };

  const handleConfirmationSuccess = (confirmationValues) => {
    console.log("Confirmation Submitted. Combined Data:", {
      sale: saleData,
      confirmation: confirmationValues,
    });
    setShowSuccess(true);
  };

  const getApplicationData = () => {
    return {
      applicationNo: initialValues.applicationNo,
      studentName: initialValues.studentName,
      amount: initialValues.amount,
      campus: initialValues.joinedCampus,
      // Add other relevant data if needed for ConfirmationHeader
    };
  };

  return (
    <div className="main-app-status-container">
      <div className="main-app-status-header">
        <div className="main-app-status-header-back-btn">
      <Button className="main-back-btn" onClick={handleBack} sx={{ mb: 2 }}>
      {/* <ArrowBack sx={{ fontSize: 24 }} /> */}
      <img src={backButton} alt="back" />
      </Button>
      </div>
      <div className="main-app-status-header-status-header">
    {!showSuccess && <StatusHeader />}
      </div>
     </div>
      <div className="main-layout-wrapper">
        <StatusSelector
          selectedStatus={selectedStatus}
          onStatusSelect={(newStatus) => {
            if (showSuccess) return;
            setSelectedStatus(newStatus);
            const pathSegment = newStatus.toLowerCase();
            const appNo = initialValues.applicationNo || applicationNo || "";
            if (appNo) navigate(`/application/${appNo}/${pathSegment}`);
          }}
          showOnlyTitle={showSuccess}
          currentStatus={showSuccess ? "Confirmation" : ""}
        />
        {!showSuccess && selectedStatus === "Sale" && (
          <ProgressHeader step={activeStep} totalSteps={steps.length} />
        )}
        {/* Progress Header */}
        {!showSuccess && selectedStatus === "Confirmation" && <ProgressHeader step={activeConfirmationStep} totalSteps={2} />}
      
      </div>
      {showSuccess ? (
        <SuccessPage
          applicationNo={initialValues.applicationNo}
          studentName={initialValues.studentName}
          amount={initialValues.amount}
          campus={initialValues.joinedCampus}
          onBack={() => navigate('/application')}
          statusType={selectedStatus === "Confirmation" ? "confirmation" : "sale"}
        />
      ) : selectedStatus === "Confirmation" ? (
        <ConfirmationHeader 
          onSuccess={handleConfirmationSuccess}
          applicationData={getApplicationData()}
          onStepChange={(step) => setActiveConfirmationStep(step)}
          saleData={saleData}
        />
      ) : selectedStatus === "Sale" ? (
        <Formik
          initialValues={initialValues}
          validate={validate}
          onSubmit={handleSubmit}
          enableReinitialize={true}
        >
          {({ values, errors, touched, setFieldValue, handleChange, validateForm, setTouched }) => (
            <Form className="main-application-form">
              <div className="main-form-wrapper">
                <StepperTabs steps={steps} activeStep={activeStep} onStepChange={handleStepChange} />
                {activeStep === 0 && (
                  <GeneralInfoSection
                    fields={getStepFields(0, selectedStatus)}
                    values={values}
                    errors={errors}
                    touched={touched}
                    handleChange={handleChange}
                    setFieldValue={setFieldValue}
                    activeStep={activeStep}
                    setActiveStep={setActiveStep}
                    steps={steps}
                    handleNext={() => handleNext(values, setFieldValue, validateForm, setTouched)}
                    handleBack={handleBack}
                  />
                )}
                {activeStep === 1 && (
                  <ConcessionInfoSection
                    fields={getStepFields(1, selectedStatus)}
                    values={values}
                    errors={errors}
                    touched={touched}
                    handleChange={handleChange}
                    setFieldValue={setFieldValue}
                    showCouponModal={showCouponModal}
                    setShowCouponModal={setShowCouponModal}
                    couponDetails={couponDetails}
                    setCouponDetails={setCouponDetails}
                    onCouponSubmit={() => handleCouponSubmit(setFieldValue)}
                    activeStep={activeStep}
                    setActiveStep={setActiveStep}
                    steps={steps}
                    handleNext={() => handleNext(values, setFieldValue, validateForm, setTouched)}
                    handleBack={handleBack}
                  />
                )}
                {activeStep === 2 && (
                  <AddressInfoSection
                    fields={getStepFields(2, selectedStatus)}
                    values={values}
                    errors={errors}
                    touched={touched}
                    handleChange={handleChange}
                    setFieldValue={setFieldValue}
                    activeStep={activeStep}
                    setActiveStep={setActiveStep}
                    steps={steps}
                    handleNext={() => handleNext(values, setFieldValue, validateForm, setTouched)}
                    handleBack={handleBack}
                  />
                )}
                {activeStep === 3 && (
                  <PaymentInfoSection
                    fields={getStepFields(3, selectedStatus)}
                    values={values}
                    errors={errors}
                    touched={touched}
                    handleChange={handleChange}
                    setFieldValue={setFieldValue}
                    activeStep={activeStep}
                    setActiveStep={setActiveStep}
                    steps={steps}
                    handleNext={() => handleNext(values, setFieldValue, validateForm, setTouched)}
                    handleBack={handleBack}
                    finishDisabled={!isPaymentStepReady(values)}
                    onFinish={async () => {
                      const errs = await validateForm();
                      // Re-tick all touched for inline display
                      const touchedFields = {};
                      Object.keys(errs).forEach((field) => {
                        touchedFields[field] = true;
                      });
                      setTouched(touchedFields);
                      if (!errs || Object.keys(errs).length === 0) {
                        alert("Payment done successfully");
                        console.log("Sale Flow Finished. Collected Data:", values);
                        setSaleData(values);
                        setShowSuccess(true);
                      }
                    }}
                    onContinue={() => {
                      console.log("Continuing to Confirmation with Sale Data:", values);
                      setSaleData(values);
                      setSelectedStatus("Confirmation");
                      const pathSegment = "confirmation";
                      const appNo = initialValues.applicationNo || applicationNo || "";
                      if (appNo) navigate(`/application/${appNo}/${pathSegment}`);
                    }}
                  />
                )}
              </div>
            </Form>
          )}
        </Formik>
      ) : selectedStatus === "Damaged" ? (
        <Formik
          initialValues={initialValues}
          validate={validate}
          onSubmit={handleSubmit}
          enableReinitialize={true}
        >
          {({ values, errors, touched, setFieldValue, handleChange, validateForm, setTouched }) => (
            <Form>
              <Damaged />
            </Form>
          )}
        </Formik>
      ) : null}
    </div>
  );
};

export default ApplicationStatusForm;
