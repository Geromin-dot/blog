import Head from 'next/head';
import Layout, { siteTitle } from '../components/layout';
import utilStyles from '../styles/utils.module.css';
 
export default function Home() {
  return (
    <Layout home>
      <Head>
        <title>{siteTitle}</title>
      </Head>
      <section className={utilStyles.headingMd}>
        <p>Hello! I am Geromin Manese. I am a student currently taking Information Technology at University of the Assumption. I am aiming to be a software engineer and video editor.</p>
        <p>My Hobbies are playing video games, watching movies; kdrama, anime, western. I also love doing my workout routines.</p>
        <p>Listening to music will never get out of my daily routine! I love listening to Keshi, NIKI, and a bunch of K-Pop artists.</p>
        <p>Foods that I love will definitely be Kare-Kare, Asado, Fried-Chicken and a ton of Chicken Breast Recipes.</p>
        <p>I see myself working in a tech company as a software engineer, where I can contribute to exciting projects and continue to grow my skills. Aside from pursuing software engineer, I would also love to see myself working in a video editing agency.</p>
        <p>
          (This is a sample website - you’ll be building a site like this on{' '}
          <a href="https://nextjs.org/learn">our Next.js tutorial</a>.)
        </p>
      </section>
    </Layout>
  );
}