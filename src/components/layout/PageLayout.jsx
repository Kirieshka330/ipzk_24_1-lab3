import Header from "./Header";

export default function PageLayout({ title, children }) {
  return (
    <div className="page">
      <Header title={title} />
      <main className="content">{children}</main>
    </div>
  );
}