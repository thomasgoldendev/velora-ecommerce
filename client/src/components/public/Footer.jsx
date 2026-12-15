const Footer = () => {
  return (
    <footer className="bg-background border-t text-muted-foreground mt-8">
      <div className="section py-10 grid gap-8 grid-cols-1 md:grid-cols-3">
        {/* Brand & Slogan */}
        <div>
          <a href="/" className="inline-block">
            <img src="/logo.png" alt="Velora" className="h-9 w-auto" />
          </a>
          <p className="text-sm mt-3">
            Discover the best deals and shop your favorite products with ease.
          </p>
        </div>

        {/* Navigation Links */}
        <div>
          <h3 className="text-base font-semibold mb-2">Quick Links</h3>
          <ul className="space-y-1 text-sm">
            <li>
              <a href="/" className="hover:text-primary">
                Home
              </a>
            </li>
            <li>
              <a href="/products" className="hover:text-primary">
                Products
              </a>
            </li>
            <li>
              <a href="/about" className="hover:text-primary">
                About Us
              </a>
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="text-base font-semibold mb-2">Newsletter</h3>
          <p className="text-sm mb-3">
            Get the latest updates and offers right into your inbox.
          </p>
          <form className="flex flex-col gap-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="px-3 py-2 rounded border focus:outline-none focus:ring focus:border-primary text-sm"
            />
            <button
              type="submit"
              className="bg-primary text-white text-sm px-4 py-2 rounded hover:bg-primary/90 transition"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      <div className="text-center text-xs text-muted-foreground mt-6 py-4 border-t">
        &copy; {new Date().getFullYear()} Velora. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
