import AdminLayout from "../layouts/AdminLayout";
import OpenModelPanel from "../components/OpenModelPanel";
import { MODELS } from "../config/models";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  const openModel = (modelKey) => {
    // Route convention: /models/:model
    navigate(`/models/${modelKey.toLowerCase()}`);
  };

  return (
    <AdminLayout>
      <div className="p-6">
        <OpenModelPanel models={MODELS} onOpen={openModel} />
      </div>
    </AdminLayout>
  );
}
