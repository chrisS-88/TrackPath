function Sidebar() {
  const navLinks = ["Dashboard", "Students", "Providers", "Settings"];

  return (
    <aside className="bg-stone-300 w-2/12 h-screen border-r">
      <div className="font-semibold border-b py-2 pl-6 mx-auto">
        <h1 className="text-2xl">TrackPath</h1>
        <h2>Dashboard</h2>
      </div>
      <ul className="pl-6 pt-8">
        {navLinks.map((link) => (
          <li className="my-4 cursor-pointer" key={link}>
            {link}
          </li>
        ))}
      </ul>
    </aside>
  );
}

export default Sidebar;
