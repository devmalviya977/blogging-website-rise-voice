import React from "react";
import justice from "../Assets/justice.png"

const About = () => {
  return (
    <div className="relative bg-beige h-screen flex items-center justify-center text-center">
      {/* Background Image */}
      <img
        src={justice} // Replace with your image path
        alt="Background"
        className="absolute  object-cover max-w-md lg:max-w-xl h-auto "
      />

      {/* Text Content */}
      <div className="relative max-w-3xl px-6">
        <h1 className="text-3xl font-extrabold text-black uppercase mb-4">
          Where Questions Find Answers, <br /> And Justice Finds A Voice
        </h1>
        <p className="text-lg font-medium text-gray-800 mb-6">
          Because Every Voice Deserves To Be Heard.
        </p>
        <p className="text-sm font-normal text-gray-700 leading-relaxed">
          We believe in the power of truth and the pursuit of justice. Our
          platform is a dedicated space where voices unite to question, answer,
          and advocate for equal rights and fairness. We aim to empower
          individuals to raise their concerns, seek clarity on criminal cases,
          and collaborate in finding justice for all.
        </p>
        <p className="text-sm font-normal text-gray-700 leading-relaxed mt-4">
          Whether you’re seeking legal insights, sharing your story, or simply
          raising your voice against injustice, <strong>[Your Website Name]</strong> is
          here to amplify your perspective. Together, we strive to build a
          community where every question matters, every answer counts, and
          every voice makes a difference.
        </p>
        <p className="text-sm font-normal text-gray-700 leading-relaxed mt-4">
          Join us as we bridge the gap between silence and action, fostering a
          society rooted in equality, transparency, and justice.
        </p>
      </div>
    </div>
  );
};

export default About;
