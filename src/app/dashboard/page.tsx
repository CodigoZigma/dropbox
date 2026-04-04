import { auth } from "@clerk/nextjs/server";
import React from "react";
import { Dropzone } from "@/components/Dropzone";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../../firebase";
import { FileType } from "../../../typings";
import { TableWrapper } from "../../components/table/TableWrapper";

type Props = {};

const Dashboard = async (props: Props) => {
  const { userId } = auth();

  const docResults = await getDocs(collection(db, "users", userId!, "files"));
  const skeletonFiles: FileType[] = docResults.docs.map((doc) => ({
    id: doc.id,
    filename: doc.data().filename || doc.id,
    timeStamp: new Date(doc.data().timeStamp?.seconds * 1000) || undefined,
    fullName: doc.data().fullname,
    downloadURL: doc.data().downloadURL,
    type: doc.data().type,
    size: doc.data().size,
  }));
  return (
    <div>
      <div>
        <Dropzone />
        <section className="container space-y-5">
          <h2 className="font-bold">Todos los archivos</h2>
          <div>
            <TableWrapper skeletonFiles={skeletonFiles} />
          </div>
        </section>
      </div>
    </div>
  );
};

export default Dashboard;
