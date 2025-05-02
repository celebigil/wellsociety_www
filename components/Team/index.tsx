import Image from 'next/image';

const teamMembers = [
  {
    name: 'Dr. Ross Carter',
    title: 'Regenerative Medicine Expert',
    imageSrc: '/images/placeholder.png',
  },
  {
    name: 'Dr. Michael Uguccioni',
    title: 'Functional Medicine & Optimization',
    imageSrc: '/images/placeholder.png',
  },
  {
    name: 'Sirin Talbot',
    title: 'Founder, Certified Peptide Therapy Expert',
    imageSrc: '/images/placeholder.png',
  },
];

const Team = () => {
  return (
    <section className="bg-blue text-white py-[10rem] px-[11rem]">
      <div className="text-right mb-[8rem]">
        <h2 className="font-h2 text-white mb-[4rem]">Meet the Visionaries Behind Well Society</h2>
        <p className="font-body-text text-white/80">
          Led by pioneers in regenerative medicine, functional health, and peptide therapy.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-[8rem]">
        {teamMembers.map((member, index) => (
          <div key={index} className="text-right">
            <div className="mb-[2rem] aspect-square overflow-hidden">
              <Image
                src={member.imageSrc}
                alt={`Portrait of ${member.name}`}
                width={400}
                height={400}
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="font-h3 text-white mb-[0.5rem]">{member.name}</h3>
            <p className="font-body-text text-white/80">{member.title}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Team;
