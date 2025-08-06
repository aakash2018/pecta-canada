import * as React from "react";
import Footer from "~/component/footer";
import Header from "~/component/header";

export interface IProfileProps {}

export default function Profile(props: IProfileProps) {
  return (
    <div>
      <Header />
        Profile page
      <Footer />
    </div>
  );
}
