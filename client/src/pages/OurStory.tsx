import { motion } from 'framer-motion';

const OurStory = () => {
  return (
    <div className="max-w-3xl mx-auto py-20 space-y-24">
      <section className="space-y-8 text-center">
        <motion.h1 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-7xl md:text-8xl font-serif leading-none tracking-tighter"
        >
          A space for <br />
          <span className="italic font-light">human</span> thought.
        </motion.h1>
        <p className="text-xl md:text-2xl text-muted font-light leading-relaxed max-w-2xl mx-auto">
          Ink & Echo was born from a simple observation: the internet is getting louder, but our conversations are getting shallower.
        </p>
      </section>

      <section className="grid gap-12 text-lg leading-relaxed text-muted font-light">
        <p>
          We believe that writing is the most powerful tool ever invented for clear thinking. When you write, you aren't just communicating with others—you're articulating the architecture of your own mind.
        </p>
        <p>
          Our mission is to create a digital ecosystem that honors that process. A place where attention isn't something to be hijacked by algorithms, but a sacred resource to be invested in ideas that matter.
        </p>
      </section>

      <section className="border-y border-border py-16 grid md:grid-cols-2 gap-12">
        <div className="space-y-4">
          <h3 className="text-foreground font-bold text-2xl font-serif italic">The Echo Effect</h3>
          <p className="text-sm">We don't just host blogs; we facilitate resonance. Every word written here is designed to find its echo in the mind of the reader.</p>
        </div>
        <div className="space-y-4">
          <h3 className="text-foreground font-bold text-2xl font-serif italic">Study-First Design</h3>
          <p className="text-sm">Education shouldn't be passive. Our unique Study Mode allows readers to instantly visualize the logic of complex articles.</p>
        </div>
      </section>

      <section className="space-y-12">
        <h2 className="text-4xl font-serif">Our Principles</h2>
        <div className="space-y-8">
          <div className="flex gap-6">
            <span className="text-4xl font-serif italic text-foreground/20">01</span>
            <div>
              <h4 className="font-bold text-xl mb-2">Quality over Velocity</h4>
              <p className="text-muted">We celebrate depth. A well-researched 20-minute read is worth more than a thousand clickbait headlines.</p>
            </div>
          </div>
          <div className="flex gap-6">
            <span className="text-4xl font-serif italic text-foreground/20">02</span>
            <div>
              <h4 className="font-bold text-xl mb-2">Privacy of Thought</h4>
              <p className="text-muted">Your reading habits are yours alone. We don't track your "interests" to sell to advertisers.</p>
            </div>
          </div>
          <div className="flex gap-6">
            <span className="text-4xl font-serif italic text-foreground/20">03</span>
            <div>
              <h4 className="font-bold text-xl mb-2">The Long Tail</h4>
              <p className="text-muted">Great ideas are timeless. We ensure that quality content remains discoverable years after it was published.</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="text-center pt-20">
         <p className="font-serif italic text-2xl">Thank you for being part of the symphony.</p>
      </footer>
    </div>
  );
};

export default OurStory;
