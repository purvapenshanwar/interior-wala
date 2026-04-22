import Header from "../../components/homepage/header";
import CustomInterior from "../../components/Whatwedo/Custominterior";

export default function Page() {
  return (
    <main>
      {/* HERO HEADER */}
      <Header
        title="Custom Interiors for Every Space"
        subtitle="Explore tailored interior solutions designed for your lifestyle."
        showForm={false}
        image="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6"
      />
      <CustomInterior />
    </main>
  );
}
