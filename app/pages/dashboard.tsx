"use client";
import * as React from "react";
import { useEffect, useState } from "react";
import Footer from "~/component/footer";
import Header from "~/component/header";
import { apiService } from "~/services/apiService";
import { getUserIdFromToken } from "./../utils/auth";

export interface IDashboardProps {}

export default function Dashboard(props: IDashboardProps) {
  const [profile, setProfile] = useState<any>(null);

  useEffect(() => {
    const userId = getUserIdFromToken();
    const fetchProfile = async () => {
      try {
        const data = await apiService.get(`/users/${userId.id}`);
        setProfile(data);
      } catch (err) {
        console.error("User profile fetch failed", err);
      }
    };

    fetchProfile();
  }, []);
  return (
    <>
      <Header />
      <section className="bg-white lg:grid lg:h-screen lg:place-content-center">
        <div className="mx-auto w-screen max-w-screen-xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-32">
          <div className="mx-auto max-w-prose text-center">
            <h1 className="text-4xl font-bold text-gray-900 sm:text-5xl">
              Welcome to
              <strong className="text-indigo-600">
                {" "}
                {profile?.firstname} {profile?.lastname}
              </strong>
            </h1>
            <p className="mt-4 text-base text-pretty text-gray-700 sm:text-lg/relaxed">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Eaque,
              nisi. Natus, provident accusamus impedit minima harum corporis
              iusto.
            </p>
            <div className="mt-4 flex justify-center gap-4 sm:mt-6">
              <a
                className="inline-block  border border-indigo-600 bg-indigo-600 px-5 py-3 font-medium text-white shadow-sm transition-colors hover:bg-indigo-700"
                href="#"
              >
                My Project
              </a>
              <a
                className="inline-block  border border-gray-400 px-5 py-3 font-medium text-gray-700 shadow-sm transition-colors hover:bg-gray-50 hover:text-gray-900"
                href="#"
              >
                Profile
              </a>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
