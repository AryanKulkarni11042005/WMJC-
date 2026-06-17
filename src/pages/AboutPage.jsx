import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, Award, History, Users, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Section, Container, SectionHeader } from '../components/ui/Layout';
import AnimatedSection, { AnimatedItem } from '../components/ui/AnimatedSection';
import { collegeInfo } from '../data/siteData';

function PageHero({ title, subtitle, breadcrumb }) {
  return (
    <div className="relative bg-[#0F172A] py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)',
          backgroundSize: '64px 64px'
        }} />
        <div className="absolute right-0 top-0 w-96 h-96 rounded-full bg-[#D4AF37]/5 blur-3xl" />
        <div className="absolute left-0 bottom-0 w-64 h-64 rounded-full bg-[#7F1D1D]/10 blur-3xl" />
      </div>
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-slate-500 text-sm font-body mb-6">
            <Link to="/" className="hover:text-[#D4AF37] transition-colors">Home</Link>
            <span>/</span>
            <span className="text-slate-300">{breadcrumb}</span>
          </div>
          <p className="font-body font-semibold text-xs tracking-[0.2em] uppercase text-[#D4AF37] mb-4">
            {breadcrumb}
          </p>
          <h1 className="font-heading font-bold text-white text-4xl sm:text-5xl lg:text-6xl leading-tight mb-6">
            {title}
          </h1>
          {subtitle && (
            <p className="font-body text-slate-300 text-lg leading-relaxed max-w-2xl">{subtitle}</p>
          )}
        </motion.div>
      </Container>
    </div>
  );
}

export default function AboutPage() {
  return (
    <main>
      <PageHero
        breadcrumb="About"
        title="About WMJC"
        subtitle="Learn about the rich history and mission of Wamanrao Muranjan Junior College of Science & Commerce, a cornerstone of education in Mulund, Mumbai."
      />

      {/* Welcome Section */}
      <Section id="welcome" className="bg-white">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection variant="slideInLeft">
              <SectionHeader
                label="Welcome"
                title="Welcome to WMJC"
                subtitle=""
              />
              <p className="font-body text-slate-600 leading-relaxed mb-6">
                The <strong>Raosaheb Balaram Dnyandeo Thakur Vidyamandir</strong>, Mulund [Reg. No.E-1403 (B)] was founded on 29th March 1957 to provide education facilities to children of Mulund. The Wamanrao Muranjan High School has grown up steadily from pre-primary to Primary & High School section in Marathi medium.
              </p>
              <p className="font-body text-slate-600 leading-relaxed mb-8">
                The <strong>Wamanrao Muranjan Junior College of Science & Commerce</strong> (English medium) is located in Neelam Nagar, Mulund (E.), northeastern suburb of Mumbai. Our SHARADA NILAYAM COMPLEX of junior college is developed on 50,000 sq. ft. land and 25,000 sq. ft. land for a play ground.
              </p>
              <p className="font-body text-slate-600 leading-relaxed">
                The overall environment in the college is invigorating with a focus on the overall development of students, who join the college from the variety of socio-economic background. The student is admitted into an atmosphere of learning and encouragement.
              </p>
            </AnimatedSection>

            <AnimatedSection variant="slideInRight">
              <div className="bg-slate-50 rounded-3xl p-8">
                <h3 className="font-heading font-bold text-[#0F172A] text-2xl mb-6">At a Glance</h3>
                {[
                  { label: 'Founded', value: 'March 29, 1957' },
                  { label: 'Junior College Est.', value: '2008' },
                  { label: 'Location', value: 'Neelam Nagar, Mulund (E), Mumbai' },
                  { label: 'Campus Area', value: '50,000 sq. ft.' },
                  { label: 'Playground', value: '25,000 sq. ft.' },
                  { label: 'Affiliated to', value: 'MSBSHSE & MSBTE' },
                ].map(({ label, value }) => (
                  <div key={label} className="flex justify-between items-start py-3 border-b border-slate-200 last:border-0">
                    <span className="font-body font-semibold text-slate-500 text-sm">{label}</span>
                    <span className="font-body text-[#0F172A] text-sm font-medium text-right max-w-[60%]">{value}</span>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </Container>
      </Section>

      {/* Background */}
      <Section id="background" className="bg-slate-50">
        <Container>
          <AnimatedSection variant="fadeInUp" className="max-w-3xl mx-auto text-center mb-16">
            <SectionHeader
              label="History"
              title="Our Background"
              center
            />
          </AnimatedSection>

          <div className="relative">
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-[#D4AF37]/30" />
            <AnimatedSection stagger className="flex flex-col gap-12">
              {[
                { year: '1957', title: 'Foundation', desc: 'Raosaheb Balaram Dnyandeo Thakur Vidyamandir established on March 29, 1957, to provide education to children of Mulund.' },
                { year: '2008', title: 'Junior College Begins', desc: 'WMJC started with general Science & Commerce, recognized by MSBSHSE, Vashi.' },
                { year: '2009', title: 'Bifocal Expansion', desc: 'Bifocal department added with Computer Science & Electronics, recognized by MSBTE, Bandra.' },
                { year: 'Today', title: 'Growing Institution', desc: 'Serving 800+ students with 5 programs across a 75,000 sq.ft. campus in Mulund (E).' },
              ].map((item, i) => (
                <AnimatedItem key={item.year} variant={i % 2 === 0 ? 'slideInLeft' : 'slideInRight'}>
                  <div className={`flex items-center gap-8 ${i % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                    <div className={`w-5/12 ${i % 2 === 0 ? 'text-right' : 'text-left'}`}>
                      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
                        <p className="font-stats font-bold text-[#D4AF37] text-3xl mb-2">{item.year}</p>
                        <h3 className="font-heading font-bold text-[#0F172A] text-xl mb-3">{item.title}</h3>
                        <p className="font-body text-slate-600 text-sm leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                    <div className="w-2/12 flex justify-center">
                      <div className="w-5 h-5 rounded-full bg-[#D4AF37] border-4 border-white shadow-lg" />
                    </div>
                    <div className="w-5/12" />
                  </div>
                </AnimatedItem>
              ))}
            </AnimatedSection>
          </div>
        </Container>
      </Section>

      {/* Management */}
      <Section id="management" className="bg-white">
        <Container>
          <AnimatedSection variant="fadeInUp" className="mb-16 text-center">
            <SectionHeader
              label="Governance"
              title="Management Committee"
              subtitle="The college is administered by the dedicated management of Raosaheb Balaram Dnyandeo Thakur Vidyamandir."
              center
            />
          </AnimatedSection>
          <AnimatedSection variant="fadeInUp">
            <div className="bg-[#0F172A] text-white rounded-3xl p-10 lg:p-14 text-center">
              <div className="w-20 h-20 rounded-full bg-[#D4AF37]/20 flex items-center justify-center mx-auto mb-6">
                <Users size={36} className="text-[#D4AF37]" />
              </div>
              <h3 className="font-heading font-bold text-white text-2xl mb-4">Raosaheb Balaram Dnyandeo Thakur Vidyamandir</h3>
              <p className="font-body text-slate-400 mb-3">Registration No: E-1403 (B)</p>
              <p className="font-body text-slate-300 text-sm leading-relaxed max-w-2xl mx-auto">
                The management body has been committed to providing quality education since 1957. Under their leadership, WMJC has grown from strength to strength, consistently delivering excellence in education.
              </p>
            </div>
          </AnimatedSection>
        </Container>
      </Section>

      {/* Principal's Desk */}
      <Section id="principal" className="bg-slate-50">
        <Container>
          <AnimatedSection variant="fadeInUp" className="max-w-3xl mx-auto">
            <SectionHeader
              label="Leadership"
              title="Vice Principal's Desk"
              center
            />
            <div className="bg-white rounded-3xl p-10 shadow-sm border border-slate-100">
              <p className="font-heading text-[#0F172A] text-xl leading-relaxed italic mb-8 text-center">
                "The student is admitted into an atmosphere of learning and encouragement by a process of interaction, which provides for sharing of information and exchange of ideas, thereby supporting the overall learning process."
              </p>
              <div className="flex items-center justify-center gap-4">
                <div className="w-14 h-14 rounded-full bg-slate-200 overflow-hidden flex items-center justify-center">
                  <img src="/images/principal.jpg" alt="Vice Principal" className="w-full h-full object-cover" />
                </div>
                <div>
                  <p className="font-body font-bold text-[#0F172A]">Vice Principal</p>
                  <p className="font-body text-slate-500 text-sm">Wamanrao Muranjan Junior College</p>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </Container>
      </Section>
    </main>
  );
}
