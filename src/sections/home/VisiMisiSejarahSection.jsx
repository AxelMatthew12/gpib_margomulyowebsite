import React from "react";
import { Card, CardBody, CardHeader, Typography, Button } from "@material-tailwind/react";
import { FingerPrintIcon } from "@heroicons/react/24/solid";
import SejarahDialog from "@/components/home/SejarahDialog";

const sejarahLengkap =
  "Sejarah GPIB Margo Mulyo Batu bermula dari sebuah kisah yang tak biasa. Pada sekitar tahun 1950-an, seorang warga Swiss bernama Jernal Eddy menemukan sebuah gedung gereja tua di Kota Batu yang telah lama tak digunakan. Dengan visi dan semangat pelayanan, ia menghidupkan kembali tempat itu sebagai sarana penginjilan—uniknya, melalui pertunjukan drama dan piringan hitam yang menarik perhatian masyarakat sekitar. Setelah memperoleh izin resmi dari Sinode GPIB, pelayanan tersebut berkembang dan menjadi cikal bakal berdirinya jemaat GPIB di Batu. Seiring waktu, jemaat ini bertumbuh dan memiliki gedung gereja bergaya kolonial yang hingga kini masih berdiri sebagai saksi sejarah, meskipun sempat mengalami renovasi akibat gempa bumi.";

const sejarahRingkas =
  "Sejarah GPIB Margo Mulyo Batu bermula dari kisah unik sekitar tahun 1950-an, saat Jernal Eddy menemukan gereja tua di Batu dan menghidupkannya kembali sebagai sarana penginjilan lewat drama dan piringan hitam…";

export default function VisiMisiSejarahSection() {
  const [openSejarah, setOpenSejarah] = React.useState(false);
  const toggleSejarah = () => setOpenSejarah((v) => !v);

  return (
    <>
      <div className="mt-32 flex flex-wrap items-center">
        {/* VISI MISI */}
        <div className="mx-auto -mt-8 w-full px-4 md:w-5/12">
          <div className="mb-6 flex items-center gap-4">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-blue-gray-900 shadow-lg">
              <FingerPrintIcon className="h-6 w-6 text-white" />
            </div>

            <div>
              <Typography variant="h3" className="font-bold" color="blue-gray">
                VISI & MISI
              </Typography>
              <Typography className="text-blue-gray-500">
                Arah pelayanan dan panggilan gereja
              </Typography>
            </div>
          </div>

          <div className="rounded-2xl border border-blue-gray-50 bg-white p-6 shadow-sm">
            <div className="mb-8">
              <Typography variant="h4" className="mb-3 font-semibold" color="blue-gray">
                Visi
              </Typography>
              <Typography className="leading-relaxed text-blue-gray-600">
                GPIB menjadi gereja yang mewujudkan damai sejahtera bagi seluruh ciptaan-Nya.
              </Typography>
            </div>

            <div className="my-6 h-px w-full bg-blue-gray-50" />

            <div className="mb-6">
              <Typography variant="h4" className="mb-3 font-semibold" color="blue-gray">
                Misi
              </Typography>

              <ol className="list-decimal space-y-4 pl-5">
                <li className="text-blue-gray-600 leading-relaxed">
                  Menjadi gereja yang terus-menerus diperbaharui dengan bertolak dari Firman Allah,
                  yang terwujud dalam perilaku kehidupan warga gereja, baik dalam persekutuan maupun
                  dalam hidup bermasyarakat.
                </li>
                <li className="text-blue-gray-600 leading-relaxed">
                  Menjadi gereja yang hadir sebagai contoh kehidupan, yang terwujud melalui inisiatif
                  dan partisipasi dalam kesetiakawanan sosial serta kerukunan dalam masyarakat, dengan
                  berbasis pada perilaku kehidupan keluarga yang kuat dan sejahtera.
                </li>
                <li className="text-blue-gray-600 leading-relaxed">
                  Menjadi gereja yang membangun keutuhan ciptaan, yang terwujud melalui perhatian
                  terhadap lingkungan hidup, semangat keesaan, serta semangat persatuan dan kesatuan
                  warga gereja sebagai warga masyarakat.
                </li>
              </ol>
            </div>
          </div>
        </div>

        {/* SEJARAH CARD */}
        <div className="mx-auto mt-24 flex w-full justify-center px-4 md:w-4/12 lg:mt-0">
          <Card className="shadow-lg border shadow-gray-500/10 rounded-lg">
            <CardHeader floated={false} className="relative h-56">
              <img
                alt="Gereja"
                src="/img/gambar-gereja.jpg"
                className="h-full w-full object-cover"
              />
            </CardHeader>

            <CardBody>
              <Typography variant="small" color="blue-gray" className="font-normal">
                Sejarah Gereja
              </Typography>

              <Typography variant="h5" color="blue-gray" className="mb-3 mt-2 font-bold">
                GPIB Margo Mulyo Batu
              </Typography>

              <Typography className="font-normal text-blue-gray-500 line-clamp-4">
                {sejarahRingkas}
              </Typography>

              <div className="mt-4">
                <Button size="sm" variant="gradient" onClick={toggleSejarah}>
                  Read more
                </Button>
              </div>
            </CardBody>
          </Card>
        </div>
      </div>

      <SejarahDialog open={openSejarah} onClose={toggleSejarah} text={sejarahLengkap} />
    </>
  );
}
