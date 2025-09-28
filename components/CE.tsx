import Image from "next/image";
import CE from "@/public/CE.jpg";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";

export default function CircularEco() {
  return (
    <>
      <div className="min-h-screen pt-20 pb-28 px-4 w-full bg-gradient-to-b from-white to-sky-200">
        <div className="flex gap-x-6">
          <svg
            className="leaf__header--case"
            viewBox="0 0 69 69"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            width={100}
            height={100}
          >
            <path
              d="M5.32004 0.00175453L0.0017455 0.00175476L0.00174573 5.32005C-0.0588266 15.9163 1.38685 40.3271 14.9794 54.0206C28.6729 67.6132 53.0878 69.0588 63.68 68.9982L68.9982 68.9982L68.9982 63.68C69.0588 53.0837 67.6131 28.6729 54.0206 14.9794C40.3271 1.38685 15.9162 -0.0588233 5.32004 0.00175453Z"
              fill="#1768CD"
            ></path>
          </svg>
          <div>
            <h2 className="text-6xl tracking-tight leading-snug font-bold">
              Why Circular Economy and LCA make each other stronger ?
            </h2>
          </div>
        </div>
        <div className="flex justify-between space-x-2 w-full pt-20">
          <Card className="w-1/2 bg-gradient-to-b from-green-100 via-white to-white">
            <CardHeader>
              <CardTitle className="text-3xl">
                Core Concepts of Circular Economy
              </CardTitle>
              <CardDescription className="text-xl">
                Key principles explained point-wise
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="list-disc pl-9 space-y-7 text-xl leading-snug">
                <li>
                  Sustainable resource use: balancing economy, society, and
                  environment
                </li>
                <li>
                  Linear vs Circular models: moving from wasteful to
                  regenerative systems
                </li>
                <li>Closing the loop: keeping materials in use</li>
                <li>
                  Narrowing the loop: improving efficiency of resource use
                </li>
                <li>
                  Slowing the loop: extending product lifetime through reuse,
                  repair, recycling
                </li>
                <li>
                  Renewable energy as a cornerstone: fossil fuels can never be
                  circular
                </li>
              </ul>
            </CardContent>
          </Card>

          <div className="w-1/2 flex items-center">
            <Image className="rounded-4xl" src={CE} height={800} width={800} alt="Circular-Economy" />
          </div>
        </div>
      </div>
    </>
  );
}
