import { FaFacebookF, FaXTwitter, FaYoutube } from "react-icons/fa6";

const Footer = () => {
  return (
    <div className="w-full  bg-[#101727]">
      <div className="container mx-auto">
        <div className="p-10 gap-2.5 grid grid-cols-1 md:grid-cols-5 text-wrap text-white">
          <div className="">
            <h2 className="text-3xl ">DigiTools</h2>
            <p className="text-nowrap text-gray-400">
              Premium digital tools for creators, <br /> professionals, and
              businesses. Work <br /> smarter with our suite of powerful <br />{" "}
              tools.
            </p>
          </div>
          <div>
            <h2>Product</h2>
            <div className="text-gray-400">
              <a href="">Features</a>
              <br />
              <a href="">Pricing</a>
              <br />

              <a href="">Templates</a>
              <br />
              <a href="">Integrations</a>
              <br />
            </div>
          </div>
          <div>
            <h2>Company</h2>
            <div className="text-gray-400">
              {" "}
              <a href="">About</a>
              <br />
              <a href="">Blog</a>
              <br />
              <a href="">Careers</a>
              <br />
              <a href="">Press</a>
              <br />
            </div>
          </div>
          <div>
            <h2>Resources</h2>
            <div className="text-gray-400">
              <a href="">Documentation</a>
              <br />
              <a href="">Help Center</a>
              <br />
              <a href="">Community</a>
              <br />
              <a href="">Contact</a>
              <br />
            </div>
          </div>
          <div>
            <div>
              <h6 className="text-white font-semibold mb-3">Social Links</h6>
              <div className="flex gap-3">
                <div className="p-2 bg-white/10 rounded-full hover:bg-white/20 cursor-pointer">
                  <FaYoutube />
                </div>
                <div className="p-2 bg-white/10 rounded-full hover:bg-white/20 cursor-pointer">
                  <FaFacebookF />
                </div>
                <div className="p-2 bg-white/10 rounded-full hover:bg-white/20 cursor-pointer">
                  <FaXTwitter />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div
          className="border-t border-gray-700 pb-16 mt-1 pt-6 flex 
        flex-col md:flex-row justify-between items-center text-sm text-gray-400 container mx-auto px-9"
        >
          <p>© 2026 Digitools. All rights reserved.</p>

          <div className="flex gap-6 mt-3 md:mt-0">
            <span className="hover:text-white cursor-pointer">
              Privacy Policy
            </span>
            <span className="hover:text-white cursor-pointer">
              Terms of Service
            </span>
            <span className="hover:text-white cursor-pointer">Cookies</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
