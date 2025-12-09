import scrollToId from "../../hooks/use-scroll-to"

const NavLink = ({ to, children }) => (
  <button
    onClick={() => scrollToId(to)}
    className="text-sm md:text-base px-3 py-2 rounded-xl hover:bg-white/10 transition"
  >
    {children}
  </button>
);

export default NavLink;