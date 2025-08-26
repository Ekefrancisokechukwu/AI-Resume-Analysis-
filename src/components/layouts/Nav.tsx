import Link from "next/link";

const Nav = () => {
  return (
    <nav className="rounded-full border border-gray-200">
      <Link
        href={"/"}
        className="inline-flex items-center justify-center px-3 py-2 text-neutral-800 hover:text-neutral-700 transition-colors  text-sm"
      >
        Cover Letter
      </Link>
      <Link
        href={"/"}
        className="inline-flex items-center justify-center px-3 py-2 text-neutral-800 hover:text-neutral-700 transition-colors  text-sm"
      >
        How it works
      </Link>
    </nav>
  );
};
export default Nav;
