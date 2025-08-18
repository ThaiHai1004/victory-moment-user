import ProfileManage from "@/features/profileManagement/components/ProfileManagement";

export const metadata = {
  title: "Management Profile",
};

export default function HomePage() {
  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <ProfileManage></ProfileManage>
    </div>
  );
}
