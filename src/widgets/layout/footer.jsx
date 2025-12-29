import PropTypes from "prop-types";
import { Typography } from "@material-tailwind/react";

const year = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="relative bg-white px-4 pt-20 pb-10">
      <div className="container mx-auto">
        {/* MAIN CONTENT */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          
          {/* LEFT – LOGO + BIG MESSAGE */}
          <div className="lg:col-span-7">
            <div className="flex items-start gap-6">
              {/* LOGO */}
              <img
                src="/img/LogoGPIB.png"
                alt="Logo GPIB"
                className="h-20 w-20 object-contain"
              />

              {/* TEXT */}
              <Typography
                variant="h2"
                className="font-light leading-tight text-blue-gray-900"
              >
                GPIB
                <br />
                Margo Mulyo Batu
              </Typography>
            </div>
          </div>

          {/* RIGHT – ADDRESS */}
          <div className="lg:col-span-5 lg:pt-6">
            <Typography
              variant="small"
              className="mb-4 font-semibold uppercase tracking-wider text-blue-gray-900"
            >
              Alamat
            </Typography>

            <Typography className="space-y-1 text-blue-gray-600">
              <p>Jl. Trunojoyo No.2, Songgokerto, </p>
              <p>Kec. Batu, Kota Batu,</p>
              <p> Jawa Timur 65312</p>
            </Typography>
          </div>
        </div>

        {/* DIVIDER */}
        <hr className="my-14 border-blue-gray-100" />

        {/* BOTTOM */}
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <Typography
            variant="small"
            className="text-center text-blue-gray-500 md:text-left"
          >
            © {year}. Website built with{" "}
            <span className="font-medium text-blue-gray-700">Creative-Team</span>.
          </Typography>

          <div className="flex items-center gap-6 text-blue-gray-500">
            <a
              href="https://www.youtube.com/@GPIBMARGOMULYOBATU"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-red-500"
            >
              YouTube
            </a>
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-pink-500"
            >
              Instagram
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

Footer.propTypes = {};
