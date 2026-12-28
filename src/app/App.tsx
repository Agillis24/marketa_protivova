import { Layout } from './components/layout';
import { Hero } from './components/hero';
import { About } from './components/about';
import { Services } from './components/services';
import { Offices } from './components/offices';
import { Faq } from './components/faq';
import { ContactForm } from './components/contact-form';

export default function App() {
  return (
    <Layout>
      <Hero />
      <About />
      <Services />
      <Offices />
      <Faq />
      <ContactForm />
    </Layout>
  );
}
