import React from "react";
import { Dialog, DialogHeader, DialogBody, DialogFooter, Button } from "@material-tailwind/react";

export default function SejarahDialog({ open, onClose, text }) {
  return (
    <Dialog open={open} handler={onClose} size="md">
      <DialogHeader>Sejarah GPIB Margo Mulyo Batu</DialogHeader>
      <DialogBody className="text-blue-gray-700 leading-relaxed">{text}</DialogBody>
      <DialogFooter>
        <Button variant="text" onClick={onClose}>
          Tutup
        </Button>
      </DialogFooter>
    </Dialog>
  );
}
