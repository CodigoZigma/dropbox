"use client";
import React from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useAppStore } from "../../store/store";
import { useUser } from "@clerk/nextjs";
import { db, storage } from "../../firebase";
import { deleteObject, ref } from "firebase/storage";
import { deleteDoc, doc } from "firebase/firestore";
import { loadBindings } from "next/dist/build/swc";
import toast from "react-hot-toast";

type Props = {};

export const DeleteModal = ({}: Props) => {
  const { user } = useUser();
  const [isDeleteModalOpen, setIsDeleteModalOpen, fileId] = useAppStore(
    (state) => [
      state.isDeleteModalOpen,
      state.setIsDeleteModalOpen,
      state.fileId,
    ]
  );

  const deleteFile = async () => {
    if (!user || !fileId) return;

    const toastId = toast.loading("Borrando...");

    const fileRef = ref(storage, `users/${user.id}/files/${fileId}`);

    try {
      deleteObject(fileRef)
        .then(async () => {
          deleteDoc(doc(db, "users", user.id, "files", fileId)).then(
            async () => {
              console.log("borrado");
              toast.success("Borrado", {
                id: toastId,
              });
            }
          );
        })
        .finally(() => {
          setIsDeleteModalOpen(false);
        });
    } catch (error) {
      console.log(error);
      setIsDeleteModalOpen(false);

      toast.success("Error borrando", {
        id: toastId,
      });
    }
  };
  return (
    <Dialog
      open={isDeleteModalOpen}
      onOpenChange={(isOpen) => {
        setIsDeleteModalOpen(isOpen);
      }}
    >
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>¿Estás seguro de borrar?</DialogTitle>
          <DialogDescription>
            Esta acción no se puede deshacer.
          </DialogDescription>
        </DialogHeader>
        <div className="grid space-x-2 py-3">
          <Button
            size={"sm"}
            className="px-3 flex-1"
            variant={"ghost"}
            onClick={() => setIsDeleteModalOpen(false)}
          >
            <span className="sr-only">Cancelar</span>
            <span>Cencelar</span>
          </Button>
          <Button
            type={"submit"}
            size={"sm"}
            variant={"destructive"}
            className="px-3 flex-1"
            onClick={() => deleteFile()}
          >
            <span className="sr-only">Borrar</span>
            <span>Borrar</span>
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
