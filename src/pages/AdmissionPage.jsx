import { useParams } from "react-router-dom";
import AdmissionForm from "../components/admission/AdmissionForm";

const AdmissionPage = () => {
  const { schoolCode } = useParams();
  console.log("schoolCode", schoolCode)

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <AdmissionForm schoolCode={schoolCode} />
    </div>
  );
};

export default AdmissionPage;
