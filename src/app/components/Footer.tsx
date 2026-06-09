export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#7FAA84] dark:bg-gray-950 text-white py-8 px-6 transition-colors">
      <div className="max-w-7xl mx-auto text-center">
        <p className="text-sm">
          © {currentYear} Devi Hidayah. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
