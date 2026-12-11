export default function Footer() {
  return (
    <footer className="border-t border-line text-ink-faint">
      <div className="container-page py-6 flex flex-wrap items-center justify-between gap-2 text-sm">
        <span>© {new Date().getFullYear()} Emmanuel Adegbaju · Dynamohtech</span>
        <span>Lagos, Nigeria · UTC+1</span>
      </div>
    </footer>
  );
}
