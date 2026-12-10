const Footer = () => (
  <footer className="bg-primary-100 py-16">
    <div className="mx-auto grid w-5/6 gap-10 md:grid-cols-3">
      <div>
        <a href="#home" className="font-montserrat text-2xl font-bold">
          Prana<span className="text-primary-500">Fit</span>
        </a>
        <p className="my-5">A fitness studio website concept for strength training, yoga, and group classes.</p>
        <p className="text-sm">Localized by Quant Technologies. Based on <a className="underline" href="https://github.com/Anubhav-dev-web/Evo_Fitness">Evo Fitness</a>.</p>
      </div>
      <div>
        <h2 className="mb-4 font-bold">Explore</h2>
        <ul className="space-y-3">
          <li><a className="underline" href="#benefits">Benefits</a></li>
          <li><a className="underline" href="#ourclasses">Classes</a></li>
          <li><a className="underline" href="#contactus">Membership demo</a></li>
        </ul>
      </div>
      <div>
        <h2 className="mb-4 font-bold">Demo only</h2>
        <p>This site does not accept memberships, bookings, or payments.</p>
      </div>
    </div>
  </footer>
);

export default Footer;
