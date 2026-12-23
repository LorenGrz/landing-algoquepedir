import Closing from '../components/Closing';
import Estados from '../components/Estados';
import Faq from '../components/Faq';
import Features from '../components/Features';
import Hero from '../components/Hero';
import LocalPanel from '../components/LocalPanel';
import Nav from '../components/Nav';
import Stack from '../components/Stack';

// The page as screens (layout-v4.md): hero (the client app), the shop panel, features (2), the order's
// states (the statement and its moment), questions, the stack (the last section, its real marks), then the
// close and the footer in one screen.
export default function Home() {
  return (
    <>
      <Nav />
      <main id="top">
        <Hero />
        <LocalPanel />
        <Features />
        <Estados />
        <Faq />
        <Stack />
      </main>
      <Closing />
    </>
  );
}
