import { Link } from 'react-router-dom';
import { ArrowLeft, Home, Building, FolderKanban, Phone } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';

export function NotFoundPage() {
  return (
    <>
      <SeoHead
        title="404 — Page Not Found | JOOPMAN"
        description="The requested page could not be located on JOOPMAN Corporate."
        noindex
      />

      <section className="flex min-h-[70vh] items-center bg-[#0B0B0C] py-24 text-white">
        <div className="mx-auto max-w-[1380px] px-6 lg:px-12">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[#FFC400]">
              ERROR 404
            </span>
            <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-6xl">
              Page Not Found
            </h1>
            <p className="mt-6 text-base leading-relaxed text-neutral-400">
              The blueprint or path you are looking for does not exist or may have been relocated.
              Please verify the address or navigate back to one of our primary sections below.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                to="/"
                className="inline-flex items-center gap-2 bg-[#E05206] px-6 py-3.5 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:bg-[#C24504]"
              >
                <Home className="h-4 w-4" />
                <span>Return to Home</span>
              </Link>
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 border border-neutral-700 px-6 py-3.5 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:border-white hover:text-white"
              >
                <FolderKanban className="h-4 w-4" />
                <span>View Projects</span>
              </Link>
            </div>

            <div className="mt-12 border-t border-neutral-800 pt-8">
              <div className="text-xs text-neutral-500">Quick Directory Links:</div>
              <div className="mt-3 flex flex-wrap gap-6 text-xs text-neutral-400">
                <Link to="/about" className="hover:text-white">About JOOPMAN</Link>
                <Link to="/businesses" className="hover:text-white">Business Divisions</Link>
                <Link to="/products" className="hover:text-white">Building Products</Link>
                <Link to="/journal" className="hover:text-white">Journal</Link>
                <Link to="/careers" className="hover:text-white">Careers</Link>
                <Link to="/contact" className="hover:text-white">Contact</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
