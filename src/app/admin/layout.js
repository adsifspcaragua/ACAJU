import ToastSucesso from "@/components/ToastSucesso";

export default function AdminLayout({ children }) {
  return (
    <>
      {children}
      <ToastSucesso />
    </>
  );
}
