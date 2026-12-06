function Header() {
  return (
    <header className="header">
      <div className="header-logo">
        <h1>ExpenseTracker</h1>
        <p>Manage your money smartly</p>
      </div>

      <div className="header-date">
        {new Date().toLocaleDateString("en-IN", {
          day: "numeric",
          month: "long",
          year: "numeric",
        })}
      </div>
    </header>
  );
}

export default Header;