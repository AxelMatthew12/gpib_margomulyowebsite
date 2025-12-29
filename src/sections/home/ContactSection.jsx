import React from "react";
import {
  Card,
  Typography,
  Button,
  Input,
  Textarea,
} from "@material-tailwind/react";
import { PageTitle } from "@/widgets/layout";
import {
  MapPinIcon,
  PhoneIcon,
  EnvelopeIcon,
  ClockIcon,
} from "@heroicons/react/24/outline";

export default function ContactSection() {

  const GMAP_EMBED_URL =
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3952.277979020699!2d112.50997699999999!3d-7.865952000000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e788747386cbb01%3A0xcbd91b69810935ed!2sGPIB%20Jemaat%20Margo%20Mulyo%20Batu!5e0!3m2!1sid!2sid!4v1767017333154!5m2!1sid!2sid"; // <-- ganti dengan EMBED src

  const CONTACT = {
    placeName: "GPIB Jemaat Margo Mulyo Batu",
    address: "Jl. Contoh Alamat No. 123, Kota ..., Provinsi ... (Kode Pos)",
    email: "sekretariat@contoh.com",
    hours: "Senin–Jumat 09.00–16.00 • Minggu 07.00–12.00",
    gmapsLink: "https://maps.app.goo.gl/1Rid7mYqsgDET6Uv9",
  };

  return (
    <section className="relative bg-white py-24 px-4">
      <div className="container mx-auto">
        <PageTitle section="Lokasi & Kontak" heading="Temukan kami">
          Silakan lihat lokasi gereja di peta dan hubungi kami melalui email.
        </PageTitle>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* ✅ CONTACT DI KIRI */}
          <div className="lg:col-span-5">
            <Card className="rounded-3xl border border-blue-gray-100 shadow-sm h-full">
              <div className="p-6">
                <Typography variant="h5" className="text-blue-gray-900">
                  Informasi Kontak
                </Typography>
                <Typography className="mt-1 text-sm text-blue-gray-500">
                  Kami siap membantu. Silakan hubungi melalui kanal berikut.
                </Typography>

                <div className="mt-6 space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPinIcon className="mt-0.5 h-5 w-5 text-blue-gray-700" />
                    <div>
                      <Typography className="text-sm font-semibold text-blue-gray-900">
                        Alamat
                      </Typography>
                      <Typography className="text-sm text-blue-gray-500">
                        {CONTACT.address}
                      </Typography>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <ClockIcon className="mt-0.5 h-5 w-5 text-blue-gray-700" />
                    <div>
                      <Typography className="text-sm font-semibold text-blue-gray-900">
                        Jam Layanan
                      </Typography>
                      <Typography className="text-sm text-blue-gray-500">
                        {CONTACT.hours}
                      </Typography>
                    </div>
                  </div>
                </div>

                {/* Optional: quick message */}
                <div className="mt-8 rounded-2xl border border-blue-gray-100 bg-blue-gray-50/40 p-4">
                  <Typography className="text-sm font-semibold text-blue-gray-900">
                    Pesan singkat
                  </Typography>
                  <Typography className="mt-1 text-xs text-blue-gray-500">
                    (Opsional) Isi untuk kebutuhan umum, nanti bisa kamu sambungkan
                    ke backend/email.
                  </Typography>

                  <div className="mt-4 space-y-3">
                    <Input label="Nama" size="lg" />
                    <Input label="Email" size="lg" />
                    <Textarea label="Pesan" rows={4} />
                    <Button className="rounded-full" fullWidth>
                      Kirim
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          </div>
          
        {/* Right Map */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-3xl border border-blue-gray-100 shadow-sm h-full">
              <div className="flex items-center justify-between gap-3 border-b border-blue-gray-100 bg-white px-5 py-4">
                <div className="min-w-0">
                  <Typography className="font-bold text-blue-gray-900 line-clamp-1">
                    {CONTACT.placeName}
                  </Typography>
                  <Typography className="text-sm text-blue-gray-500 line-clamp-1">
                    {CONTACT.address}
                  </Typography>
                </div>

                {CONTACT.gmapsLink ? (
                  <a href={CONTACT.gmapsLink} target="_blank" rel="noreferrer">
                    <Button size="sm" variant="outlined" className="rounded-full">
                      Buka Maps
                    </Button>
                  </a>
                ) : null}
              </div>

              <div className="relative aspect-[16/10] w-full bg-blue-gray-50">
                <iframe
                  title="Google Maps"
                  src={GMAP_EMBED_URL}
                  className="absolute inset-0 h-full w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
