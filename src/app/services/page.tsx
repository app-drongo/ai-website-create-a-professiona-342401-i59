import Pageheader from '@/components/Pageheader';
import Services1 from '@/components/Services1';
import Features1 from '@/components/Features1';
import Contactservices from '@/components/Contactservices';

export default function ServicesPage() {
  return (
    <main className="min-h-screen">
      <section id="section-0" className="scroll-mt-16">
        <Pageheader />
      </section>
      <section id="section-1" className="scroll-mt-16">
        <Services1 />
      </section>
      <section id="section-2" className="scroll-mt-16">
        <Features1 />
      </section>
      <section id="section-3" className="scroll-mt-16">
        <Contactservices />
      </section>
    </main>
  );
}