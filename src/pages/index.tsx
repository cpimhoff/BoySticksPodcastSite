import Image from "next/image";

import { getAllEpisodes } from "@/data/episodes";
import { Episode } from "@/data/types";
import EpisodeIndex from "@/components/EpisodeIndex";
import {DESCRIPTION} from "@/constants";

type HomePageProps = { episodes: Episode[] };
export default function Home({ episodes }: HomePageProps) {
  return (
    <>
      <Image
        src="key.png"
        width={1000}
        height={1000}
        alt={"BoySticks"}
        className="mx-auto w-full -mt-8 sm:-mt-16"
      />

      <p className="my-8">
        {DESCRIPTION}
      </p>

      <div className="mt-16">
        <EpisodeIndex episodes={episodes} />
      </div>
    </>
  );
}

export async function getStaticProps() {
  const episodes = await getAllEpisodes("release");
  const props: HomePageProps = { episodes };
  return { props };
}
