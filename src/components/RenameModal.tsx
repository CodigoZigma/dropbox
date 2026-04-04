"use client";

import React, { useState } from "react";
import { useAppStore } from "../../store/store";
import { useUser } from "@clerk/nextjs";
import { ref } from "firebase/storage";
import { db, storage } from "../../firebase";
import { doc, updateDoc } from "firebase/firestore";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import toast from "react-hot-toast";

type Props = {};

const RenameModal = (props: Props) => {
  const { user } = useUser();
  const [input, setInput] = useState("");
  const [isRenameModalOpen, setIsRenameModalOpen, fileId, filename] =
    useAppStore((state) => [
      state.isRenameModalOpen,
      state.setIsRenameModalOpen,
      state.fileId,
      state.filename,
    ]);

  const renameFile = async () => {
    if (!user || !fileId || !filename) return;

    const toastId = toast.loading("Renombrar..");

    try {
      await updateDoc(doc(db, "users", user.id, "files"), fileId, {
        filename: input,
      })
        .then(async () => {
          toast.success("Renombrado", {
            id: toastId,
          });

          console.log("renombrado");
          setInput("");
        })
        .finally(() => {
          setIsRenameModalOpen(false);
        });
    } catch (error) {
      console.log(error);
      setIsRenameModalOpen(false);
    }
  };
  return (
    <Dialog
      open={isRenameModalOpen}
      onOpenChange={(isOpen) => {
        setIsRenameModalOpen(isOpen);
      }}
    >
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Renomabrar archivo</DialogTitle>
          <Input
            id="link"
            defaultValue={filename}
            onChange={(e) => {
              setInput(e.target.value);
            }}
            onKeyDownCapture={(e) => {
              if (e.key === "Enter") {
                renameFile();
              }
            }}
          />
        </DialogHeader>
        <div className="grid space-x-2 py-3">
          <Button
            size={"sm"}
            className="px-3 flex-1"
            variant={"ghost"}
            onClick={() => setIsRenameModalOpen(false)}
          >
            <span className="sr-only">Cancelar</span>
            <span>Cencelar</span>
          </Button>
          <Button
            type={"submit"}
            size={"sm"}
            className="px-3 flex-1"
            onClick={() => renameFile()}
          >
            <span className="sr-only">Renombrar</span>
            <span>Renombrar</span>
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default RenameModal;
