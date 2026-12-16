import "./page.admin.css";
import ToastSucesso from "@/components/ToastSucesso";

export default function AdminLayout({ children }) {
  return (
    <div className="adminLayout">
      {children}
      <ToastSucesso />
    </div>
  );
}
