import { useEffect, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useParams,
  useNavigate,
} from "react-router-dom";
import HomePage from "./pages/HomePage/HomePage";
import PersonDetail from "./pages/PersonDetail/PersonDetail";
import BusinessDetail from "./pages/BusinessDetail/BusinessDetail";
import InsydeInfoForm from "./pages/InsydeInfoForm/InsydeInfoForm";
import Loader from "./components/ui/Loader/Loader";
import AOS from "aos";
import "aos/dist/aos.css";

const API_BASE = import.meta.env.VITE_API_BASE;

function ProfileRouter({ scanType = "link" }) {
  const { type, slug } = useParams();
  const navigate = useNavigate();
  const [status, setStatus] = useState("loading");
  const [resolvedType, setResolvedType] = useState(null);

  useEffect(() => {
    if (!slug) { navigate("/", { replace: true }); return; }

    const scanSuffix = scanType === "qr" ? "/qr" : scanType === "nfc" ? "/nfc" : "";

    function resolveType(data) {
      const d = data?.data || data;
      const profilePath = d?.user_info?.profile_path || "";
      if (profilePath.includes("/business/")) return "business";
      if (profilePath.includes("/personal/")) return "personal";

      const isBusiness = d?.user_info?.is_business;
      if (isBusiness === true) return "business";
      if (isBusiness === false) return "personal";

      if (d?.company_info) return "business";

      const cardType = d?.card?.card_type;
      if (cardType === "business") return "business";
      if (cardType === "personal") return "personal";

      return null;
    }

    function fetchJson(path) {
      return fetch(`${API_BASE}${path}`)
        .then((r) => {
          if (!r.ok) throw new Error("not_found");
          return r.json();
        });
    }

    function fetchProfile() {
      const primary =
        type === "business"
          ? `/api/v1/business/person/${slug}/`
          : `/api/v1/person/${slug}/`;
      const fallback =
        type === "business"
          ? `/api/v1/person/${slug}/`
          : `/api/v1/business/person/${slug}/`;

      return fetchJson(primary).catch(() => fetchJson(fallback));
    }

    function handleData(data) {
      const d = data?.data || data;
      const correct = resolveType(data);
      if (!correct) { setStatus("error"); return; }

      const hashId = d?.user_info?.hash_id || slug;

      if (correct !== type || hashId !== slug) {
        navigate(`/${correct}/${hashId}${scanSuffix}`, { replace: true });
      } else {
        setResolvedType(correct);
        setStatus("ok");
      }
    }

    fetchProfile()
      .then(handleData)
      .catch(() => setStatus("error"));
  }, [type, slug, navigate, scanType]);

  if (status === "loading") return <Loader />;

  if (status === "error") {
    return (
      <div style={{
        position: "fixed", inset: 0, display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center", gap: 12,
        background: "#0b0b0b"
      }}>
        <p style={{ color: "#d4af37", fontSize: 14, fontFamily: "Poppins, sans-serif" }}>
          Profil tapılmadı.
        </p>
        <a href="/" style={{ color: "#d4af37", fontSize: 12, fontFamily: "Poppins, sans-serif" }}>
          Ana səhifəyə qayıt
        </a>
      </div>
    );
  }

  if (resolvedType === "business") {
    return <BusinessDetail hashId={slug} scanType={scanType} />;
  }
  return <PersonDetail hashId={slug} scanType={scanType} />;
}

function App() {
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/insyde-info-form" element={<InsydeInfoForm />} />
        <Route path="/:type/:slug" element={<ProfileRouter scanType="link" />} />
        <Route path="/:type/:slug/qr" element={<ProfileRouter scanType="qr" />} />
        <Route path="/:type/:slug/nfc" element={<ProfileRouter scanType="nfc" />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
